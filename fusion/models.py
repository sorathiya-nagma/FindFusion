

# Create your models here.
from django.db import models
from django.contrib.auth.models import User


class LostItem(models.Model):
    IMAGE_TYPES = [
        ('real', 'Real Uploaded Photo'),
        ('ai_generated', 'AI-Generated Representation'),
    ]

    item_name = models.CharField(max_length=200)
    description = models.TextField()

    category = models.CharField(max_length=100, blank=True)
    color = models.CharField(max_length=100, blank=True)

    location = models.CharField(max_length=200)
    date = models.DateField()

    image = models.ImageField(
        upload_to='lost_items/',
        blank=True,
        null=True
    )

    image_type = models.CharField(
        max_length=20,
        choices=IMAGE_TYPES,
        default='real'
    )

    generation_prompt = models.TextField(
        blank=True,
        null=True
    )

    contact_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=30)
    email = models.EmailField()

    message = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    user = models.ForeignKey(
    User,
    on_delete=models.CASCADE,
    null=True,
    blank=True,
    related_name="lost_items"
    )

    def __str__(self):
        return self.item_name


class FoundItem(models.Model):

    item_name = models.CharField(max_length=200)

    description = models.TextField()

    category = models.CharField(
        max_length=100,
        blank=True
    )

    color = models.CharField(
        max_length=100,
        blank=True
    )

    location = models.CharField(
        max_length=200
    )

    date = models.DateField()

    image = models.ImageField(
        upload_to="found_items/",
        blank=True,
        null=True
    )

    contact_name = models.CharField(
        max_length=150
    )

    phone = models.CharField(
        max_length=30
    )

    email = models.EmailField()

    message = models.TextField(
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.item_name

class Notification(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    lost_item = models.ForeignKey(
        LostItem,
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    found_item = models.ForeignKey(
        FoundItem,
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    match_score = models.PositiveIntegerField()

    message = models.CharField(max_length=300)

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.message