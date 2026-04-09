"""
Run this to populate the database with sample data.
Usage: python manage.py shell < seed_data.py
"""
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import CompanyInfo, TeamMember

# Company Info
CompanyInfo.objects.update_or_create(pk=1, defaults={
    'company_name': 'MZ Digital Solutions',
    'mission': 'To build practical, user-friendly digital tools that simplify everyday tasks for businesses and individuals.',
    'vision': 'To become a trusted name in web development and digital solutions across Pakistan and beyond.',
    'description': 'We specialize in full-stack web development, custom WordPress solutions, and building online utility platforms. From library management systems to calculator hubs, we turn ideas into working products.',
})

# Team Members
members = [
    {
        'name': 'Mohammad Muzamil',
        'role': 'developer',
        'bio': 'Full-stack developer with experience in Django, PHP, and Node.js. NAVTTC certified from Arfa Karim Technology Park.',
        'image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': 'https://github.com/Dosani420',
    },
    {
        'name': 'Ahmed Raza',
        'role': 'designer',
        'bio': 'UI/UX designer focused on clean, modern interfaces. Passionate about creating intuitive user experiences.',
        'image': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': 'https://github.com/',
    },
    {
        'name': 'Fatima Khan',
        'role': 'manager',
        'bio': 'Project manager who keeps the team on track. Experienced in agile methodologies and client communication.',
        'image': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': '',
    },
    {
        'name': 'Ali Hassan',
        'role': 'developer',
        'bio': 'Backend developer specializing in Python and database design. Loves writing clean, efficient code.',
        'image': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': 'https://github.com/',
    },
    {
        'name': 'Sara Malik',
        'role': 'qa',
        'bio': 'QA engineer with a sharp eye for bugs. Ensures every feature works perfectly before it goes live.',
        'image': 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': 'https://github.com/',
    },
    {
        'name': 'Usman Tariq',
        'role': 'devops',
        'bio': 'DevOps engineer handling deployments, CI/CD pipelines, and server infrastructure.',
        'image': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&fit=crop',
        'linkedin': 'https://linkedin.com/',
        'github': 'https://github.com/',
    },
]

for m in members:
    TeamMember.objects.get_or_create(name=m['name'], defaults=m)

print(f"Done! Added {CompanyInfo.objects.count()} company info and {TeamMember.objects.count()} team members.")
