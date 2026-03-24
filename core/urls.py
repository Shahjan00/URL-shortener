from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("login/", views.login_view, name="login"),
    path("signup/", views.signup_view, name="signup"),
    path("app/dashboard/", views.dashboard, name="dashboard"),
    path("app/urls/", views.url_list, name="url_list"),
    path("app/urls/new/", views.url_generate, name="url_generate"),
]
