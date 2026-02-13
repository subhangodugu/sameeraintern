from django.http import JsonResponse
from .models import Job

def post_job(request):
    if request.method == "POST":
        Job.objects.create(
            title=request.POST['title'],
            skills=request.POST['skills'],
            salary=request.POST['salary']
        )
        return JsonResponse({"msg": "Job Posted"})

def list_jobs(request):
    jobs = list(Job.objects.values())
    return JsonResponse(jobs, safe=False)
