from django.urls import path
from .views import post_job, list_jobs

urlpatterns = [
    path('post/', post_job),
    path('list/', list_jobs),
]
