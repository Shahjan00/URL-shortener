from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("login/", views.login_view, name="login"),
    path("signup/", views.signup_view, name="signup"),
    path("logout/", views.logout_view, name="logout"),
    path("app/dashboard/", views.dashboard, name="dashboard"),
    path("app/urls/", views.url_list, name="url_list"),
    path("app/urls/new/", views.url_generate, name="url_generate"),
    path("app/settings/", views.settings_view, name="settings"),
    path("app/urls/delete/<int:id>", views.url_delete, name="url_delete"),
    path("app/urls/toggle-visibility/<int:id>", views.url_toggle_visibility, name="url_toggle_visibility"),

    path("<str:id>", views.red, name='red'),
]
