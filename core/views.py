from django.contrib import messages
from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.shortcuts import redirect, render, get_object_or_404
from django.views.decorators.http import require_http_methods
from .models import Link, Click
from django.db.models import F
from django.db.models import Sum

BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"

def encode_base64(num):
    if num == 0:
        return BASE64[0]
    
    result = []
    
    while num > 0:
        result.append(BASE64[num % 64])
        num //= 64
    
    return ''.join(reversed(result))

def home(request):
    return render(request, "home.html")


@require_http_methods(["GET", "POST"])
def login_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":
        email = request.POST.get("email")
        password = request.POST.get("password")

        if not email or not password:
            messages.error(request, "Please enter your email and password.")
            return render(request, "login.html", {"email": email})

        user = authenticate(request, username=email, password=password)
        if user is None:
            messages.error(request, "Invalid login credentials.")
            return render(request, "login.html", {"email": email})

        login(request, user)
        messages.success(request, "Welcome back.")
        return redirect("dashboard")

    return render(request, "login.html")


@require_http_methods(["GET", "POST"])
def signup_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":
        full_name = request.POST.get("full_name", "").strip()
        email = request.POST.get("email", "").strip().lower()
        password = request.POST.get("password", "")

        if not full_name or not email or not password:
            messages.error(request, "Please complete all required fields.")
            return render(
                request,
                "signup.html",
                {"full_name": full_name, "email": email},
            )

        if User.objects.filter(username=email).exists():
            messages.error(request, "An account already exists with this email.")
            return render(
                request,
                "signup.html",
                {"full_name": full_name, "email": email},
            )

        first_name, _, last_name = full_name.partition(" ")
        user = User.objects.create_user(
            username=email,
            email=email,
            first_name=first_name,
            last_name=last_name,
            password=password,
        )
        login(request, user)
        messages.success(request, "Your account is ready.")
        return redirect("dashboard")

    return render(request, "signup.html")


@login_required(login_url="login")
def logout_view(request):
    logout(request)
    messages.success(request, "You are logged out.")
    return redirect("home")


@login_required(login_url="login")
def dashboard(request):
    links = Link.objects.filter(user=request.user).order_by("-created_at")
    total_click = Link.objects.filter(user=request.user).aggregate(Sum('click_count'))['click_count__sum'] or 0
    total_link = Link.objects.filter(user=request.user).count()
    public_link = Link.objects.filter(user=request.user, is_public=True).count()
    private_link = total_link - public_link
    recent_clicks = Click.objects.filter(link__user=request.user).select_related('link').order_by('-timestamp')[:5]
    top_links = Link.objects.filter(user=request.user).order_by('-click_count')[:5]   # top 5
    

    return render(
        request,
        "dashboard.html",
        {"links": links,
         "clicks" : total_click,
         "total_link": total_link,
         "public_link":public_link,
         "private_link": private_link,
         "recent_clicks": recent_clicks,
         "top_links": top_links,
         },
    )


@login_required(login_url="login")
def url_list(request):
    links = Link.objects.filter(user=request.user).order_by("-created_at")
    return render(request, "url_list.html", {"links": links})


@login_required(login_url="login")
@require_http_methods(["GET", "POST"])
def url_generate(request):
    generated_short_url = None
    user = request.user

    if request.method == 'POST':
        url = request.POST.get('long_url')
        url_obj = Link.objects.create(original_url=url,is_public = True, user=user)
        short_code = encode_base64(url_obj.id)
        url_obj.short_code = short_code
        url_obj.save()
        print("------------------------------------------------------")
        generated_short_url = f"http://localhost/{short_code}"
        
    return render(request, "url_generate.html", {"generated_short_url": generated_short_url})


def red(request, id):
    # link = get_object_or_404(Link, short_code=id)
    link = Link.objects.filter(short_code=id, is_public=True).first()
    link.click_count = F('click_count') + 1
    link.save()
    Click.objects.create(link=link)
    return redirect(link.original_url)

@login_required(login_url="login")
def url_delete(request, id):
    link = get_object_or_404(Link, id=id)
    link.delete()
    messages.success(request, "URL deleted successfully.")
    return redirect("url_list")

@login_required(login_url="login")
def url_toggle_visibility(request, id):
    link = get_object_or_404(Link, id=id)
    link.is_public = not link.is_public
    link.save()
    messages.success(request, "URL visibility toggled successfully.")
    return redirect("url_list")


@login_required(login_url="login")
@require_http_methods(["GET", "POST"])
def settings_view(request):
    error_message = ""
    success_message = ""

    if request.method == "POST":
        new_password = request.POST.get("new_password", "")
        confirm_password = request.POST.get("confirm_password", "")

        if not new_password or not confirm_password:
            error_message = "Please fill in both password fields."
        elif new_password != confirm_password:
            error_message = "New password and confirm password must match."
        else:
            request.user.set_password(new_password)
            request.user.save()
            update_session_auth_hash(request, request.user)
            success_message = "Password updated successfully."

    return render(
        request,
        "settings.html",
        {
            "email": request.user.email or request.user.username,
            "error_message": error_message,
            "success_message": success_message,
        },
    )
