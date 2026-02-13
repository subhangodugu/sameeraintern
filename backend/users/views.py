from django.http import JsonResponse
from .models import User

def register_user(request):
    if request.method == "POST":
        User.objects.create(
            name=request.POST['name'],
            email=request.POST['email'],
            role=request.POST['role']
        )
        return JsonResponse({"msg": "Registered"})
