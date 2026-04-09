# Task 2: Dynamic About Page with Team Management System

## About
A professional About Page built with Django that dynamically displays company information and team members from a database. Includes a custom admin panel for managing team data, search/filter functionality, and a modern dark-themed UI.

## Features
- Company info (name, mission, vision, services) editable from Django admin
- 6 team member cards with profile image, name, role, bio, and social links
- Team data stored in SQLite database and rendered dynamically
- Django built-in admin panel at `/admin/` for full CRUD
- Custom admin panel at `/manage/` for a friendlier team management interface
- Search by name (instant JS filtering + Django API on Enter key)
- Filter by role (Developer, Designer, Manager, DevOps, QA)
- Modal popup with full profile details
- Dark/Light mode toggle (saved in localStorage)
- Scroll animations on all sections
- Lazy loading on profile images
- Fully responsive (desktop, tablet, mobile)
- Hamburger menu on mobile screens

## Tech Stack
- **Backend:** Django 6.0 + Python 3
- **Database:** SQLite (built-in, no setup needed)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Auth:** Django's built-in authentication for admin access

## Setup & Running

```bash
# 1. Install Django
pip install django

# 2. Navigate to project folder
cd aboutpage_project

# 3. Run migrations
python manage.py migrate

# 4. Seed the database with sample data
python manage.py shell < seed_data.py

# 5. Create a superuser for admin access
python manage.py createsuperuser

# 6. Start the server
python manage.py runserver
```

Then open:
- **About Page:** http://127.0.0.1:8000/
- **Django Admin:** http://127.0.0.1:8000/admin/
- **Custom Admin:** http://127.0.0.1:8000/manage/

## Default Admin Credentials
- Username: `admin`
- Password: `admin123`

## File Structure
```
aboutpage_project/
├── manage.py
├── db.sqlite3
├── seed_data.py              # Sample data loader
├── README.md
├── config/                   # Django project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── core/                     # Main app
│   ├── models.py             # CompanyInfo + TeamMember models
│   ├── views.py              # Page views + search API + custom admin
│   ├── admin.py              # Django admin registration
│   ├── forms.py              # Team member form
│   └── urls.py               # App routes
├── templates/
│   ├── base.html             # Shared layout
│   ├── about.html            # Main about + team page
│   ├── manage_team.html      # Custom admin panel
│   ├── edit_member.html      # Edit member form
│   └── login.html            # Admin login page
└── static/
    ├── css/style.css         # All styles (dark/light theme)
    └── js/script.js          # Search, filter, modal, animations
```

## Author
**Mohammad Muzamil** – Web Developer
