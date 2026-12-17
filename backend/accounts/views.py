from django.conf import settings
from django.db import connection
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from django.contrib.auth import authenticate
from .models import User
from .serializers import LoginSerializer, RegisterSerializer, UserSerializer
REFRESH_COOKIE = "refresh_token"
def set_refresh_cookie(response, token):
    response.set_cookie(REFRESH_COOKIE, str(token), max_age=int(settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds()), httponly=True, secure=not settings.DEBUG, samesite="Lax", path="/api/auth/")
    return response
class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        data = LoginSerializer(data=request.data); data.is_valid(raise_exception=True)
        user = authenticate(request, username=data.validated_data["email"], password=data.validated_data["password"])
        if not user:
            return Response({"detail": "Invalid email or password."}, status=401)
        refresh = RefreshToken.for_user(user)
        return set_refresh_cookie(Response({"access": str(refresh.access_token), "user": UserSerializer(user).data}), refresh)

class RegisterView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        data = RegisterSerializer(data=request.data); data.is_valid(raise_exception=True)
        name = data.validated_data["name"]
        first_name, _, last_name = name.partition(" ")
        user = User.objects.create_user(
            email=data.validated_data["email"], password=data.validated_data["password"],
            first_name=first_name, last_name=last_name,
            given_name=first_name, family_name=last_name,
        )
        refresh = RefreshToken.for_user(user)
        return set_refresh_cookie(Response({"access": str(refresh.access_token), "user": UserSerializer(user).data}), refresh, )
class CookieTokenRefreshView(TokenRefreshView):
    permission_classes = [AllowAny]
    def post(self, request):
        token = request.COOKIES.get(REFRESH_COOKIE)
        if not token: return Response({"detail": "Refresh token is required."}, status=401)
        serializer = TokenRefreshSerializer(data={"refresh": token}, context={"request": request})
        serializer.is_valid(raise_exception=True)
        response = Response(serializer.validated_data)
        if response.status_code < 300 and "refresh" in response.data: set_refresh_cookie(response, response.data.pop("refresh"))
        return response
class LogoutView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        token = request.COOKIES.get(REFRESH_COOKIE)
        if token:
            try: RefreshToken(token).blacklist()
            except TokenError: pass
        response = Response(status=204); response.delete_cookie(REFRESH_COOKIE, path="/api/auth/"); return response
class MeView(APIView):
    def get(self, request): return Response(UserSerializer(request.user).data)
class HealthView(APIView):
    permission_classes = [AllowAny]
    def get(self, request): return Response({"status": "ok"})
class DatabaseHealthView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        try:
            with connection.cursor() as cursor: cursor.execute("SELECT 1")
            return Response({"status": "ok", "database": "available"})
        except Exception: return Response({"status": "error", "database": "unavailable"}, status=503)
