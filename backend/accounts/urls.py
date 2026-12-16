from django.urls import path
from rest_framework_simplejwt.views import TokenVerifyView
from .views import GoogleLoginView, LoginView, RegisterView, CookieTokenRefreshView, LogoutView, MeView
urlpatterns = [path("google/", GoogleLoginView.as_view()), path("login/", LoginView.as_view()), path("register/", RegisterView.as_view()), path("token/refresh/", CookieTokenRefreshView.as_view()), path("token/verify/", TokenVerifyView.as_view()), path("logout/", LogoutView.as_view()), path("me/", MeView.as_view())]
