from django.contrib.auth.models import AbstractUser
from django.db import models
class User(AbstractUser):
    username = None
    email = models.EmailField(unique=True)
    google_sub = models.CharField(max_length=255, unique=True, null=True, blank=True)
    given_name = models.CharField(max_length=150, blank=True)
    family_name = models.CharField(max_length=150, blank=True)
    picture_url = models.URLField(max_length=500, blank=True)
    locale = models.CharField(max_length=20, blank=True)
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []
