from django import forms
from .models import LostItem, FoundItem


class LostItemForm(forms.ModelForm):
    class Meta:
        model = LostItem
        fields = [
            'item_name',
            'description',
            'category',
            'color',
            'location',
            'date',
            'image',
            'contact_name',
            'phone',
            'email',
            'message',
        ]

        widgets = {
            'item_name': forms.TextInput(attrs={
                'placeholder': 'e.g. Black Wallet'
            }),

            'description': forms.Textarea(attrs={
                'placeholder': 'Describe your lost item...'
            }),

            'category': forms.TextInput(attrs={
                'placeholder': 'e.g. Wallet, Mobile, Bag'
            }),

            'color': forms.TextInput(attrs={
                'placeholder': 'e.g. Black, Blue, Silver'
            }),

            'location': forms.TextInput(attrs={
                'placeholder': 'Where did you lose it?'
            }),

            'date': forms.DateInput(attrs={
                'type': 'date'
            }),

            'contact_name': forms.TextInput(attrs={
                'placeholder': 'Your name'
            }),

            'phone': forms.TextInput(attrs={
                'placeholder': 'Phone number'
            }),

            'email': forms.EmailInput(attrs={
                'placeholder': 'Email address'
            }),

            'message': forms.Textarea(attrs={
                'placeholder': 'Additional information...'
            }),
        }
class FoundItemForm(forms.ModelForm):

    class Meta:
        model = FoundItem

        fields = [
            'item_name',
            'description',
            'category',
            'color',
            'location',
            'date',
            'image',
            'contact_name',
            'phone',
            'email',
            'message',
        ]

        widgets = {
            'item_name': forms.TextInput(attrs={
                'placeholder': 'e.g. Black Wallet'
            }),

            'description': forms.Textarea(attrs={
                'placeholder': 'Describe the found item...'
            }),

            'category': forms.TextInput(attrs={
                'placeholder': 'e.g. Wallet, Mobile, Bag'
            }),

            'color': forms.TextInput(attrs={
                'placeholder': 'e.g. Black, Blue, Silver'
            }),

            'location': forms.TextInput(attrs={
                'placeholder': 'Where did you find it?'
            }),

            'date': forms.DateInput(attrs={
                'type': 'date'
            }),

            'contact_name': forms.TextInput(attrs={
                'placeholder': 'Your name'
            }),

            'phone': forms.TextInput(attrs={
                'placeholder': 'Phone number'
            }),

            'email': forms.EmailInput(attrs={
                'placeholder': 'Email address'
            }),

            'message': forms.Textarea(attrs={
                'placeholder': 'Additional information...'
            }),
        }