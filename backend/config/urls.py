from django.contrib import admin
from django.urls import include, path
from accounts.views import HealthView, DatabaseHealthView
urlpatterns = [path("admin/", admin.site.urls), path("api/auth/", include("accounts.urls")), path("api/health/", HealthView.as_view()), path("api/health/database/", DatabaseHealthView.as_view())]
