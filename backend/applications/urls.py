from django.urls import path
from .views import apply_job

urlpatterns = [
    path('apply/', apply_job),
]
