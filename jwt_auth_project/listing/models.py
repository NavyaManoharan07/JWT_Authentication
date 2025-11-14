from django.db import models
from django.contrib.auth.models import User

class Listing(models.Model):
    # Optional: link listing to a user
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='listings', null=True, blank=True)

    title = models.CharField(max_length=200)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)  # automatically set when created
    updated_at = models.DateTimeField(auto_now=True)      # automatically updated on save

    def __str__(self):
        return self.title
