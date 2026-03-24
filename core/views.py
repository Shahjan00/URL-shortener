import random
import string
from urllib.parse import urlparse

from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.shortcuts import redirect, render
from django.views.decorators.http import require_http_methods

def home(request):
    return render(request, "home.html")


@require_http_methods(["GET", "POST"])
def login_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":
        email = request.POST.get("email", "").strip().lower()
        password = request.POST.get("password", "")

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


# @login_required(login_url="login")
def dashboard(request):
    return render(
        request,
        "dashboard.html",
    )


@login_required(login_url="login")
def url_list(request):
    return render(request, "url_list.html")


# @login_required(login_url="login")
# @require_http_methods(["GET", "POST"])
def url_generate(request):
    return render(request, "url_generate.html")
