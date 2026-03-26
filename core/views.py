from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.shortcuts import redirect, render, get_object_or_404
from django.views.decorators.http import require_http_methods
from .models import Link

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
    links = Link.objects.all().order_by("-created_at")
    return render(
        request,
        "dashboard.html",
        {"links": links},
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

