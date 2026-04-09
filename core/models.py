from django.db import models


class CompanyInfo(models.Model):
    """
    Singleton model — only one row should exist.
    Stores the company/about section info that admins can edit.
    """
    company_name = models.CharField(max_length=200)
    mission = models.TextField(help_text="Company mission statement")
    vision = models.TextField(help_text="Company vision statement")
    description = models.TextField(help_text="Short description of services")

    class Meta:
        verbose_name = "Company Info"
        verbose_name_plural = "Company Info"

    def __str__(self):
        return self.company_name

    def save(self, *args, **kwargs):
        # Make sure only one CompanyInfo row exists
        self.pk = 1
        super().save(*args, **kwargs)


ROLE_CHOICES = [
    ('developer', 'Developer'),
    ('designer', 'Designer'),
    ('manager', 'Manager'),
    ('devops', 'DevOps'),
    ('qa', 'QA Engineer'),
    ('intern', 'Intern'),
]


class TeamMember(models.Model):
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=50, choices=ROLE_CHOICES)
    bio = models.TextField(max_length=300, help_text="Short bio (max 300 chars)")
    image = models.URLField(help_text="Profile image URL", blank=True)
    linkedin = models.URLField(blank=True)
    github = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.name} – {self.get_role_display()}"
