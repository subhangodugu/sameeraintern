from django.http import JsonResponse
from .models import Application
from users.models import User
from jobs.models import Job

def apply_job(request):
    if request.method == "POST":
        user = User.objects.get(id=request.POST['user_id'])
        job = Job.objects.get(id=request.POST['job_id'])

        Application.objects.create(user=user, job=job)

        return JsonResponse({"msg": "Applied"})
