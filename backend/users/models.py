from django.db import models

class User(models.Model):
    name = models.CharField(max_length=50)
    email = models.EmailField()
    role = models.CharField(max_length=20)  # freelancer / recruiter

    def __str__(self):
        return self.name
