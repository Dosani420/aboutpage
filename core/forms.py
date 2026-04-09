from django import forms
from .models import TeamMember


class TeamMemberForm(forms.ModelForm):
    class Meta:
        model = TeamMember
        fields = ['name', 'role', 'bio', 'image', 'linkedin', 'github']
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'form-input',
                'placeholder': 'Full Name'
            }),
            'role': forms.Select(attrs={
                'class': 'form-input',
            }),
            'bio': forms.Textarea(attrs={
                'class': 'form-input',
                'placeholder': 'Short bio...',
                'rows': 3
            }),
            'image': forms.URLInput(attrs={
                'class': 'form-input',
                'placeholder': 'https://example.com/photo.jpg'
            }),
            'linkedin': forms.URLInput(attrs={
                'class': 'form-input',
                'placeholder': 'https://linkedin.com/in/username'
            }),
            'github': forms.URLInput(attrs={
                'class': 'form-input',
                'placeholder': 'https://github.com/username'
            }),
        }
