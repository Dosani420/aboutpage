from django.urls import path
from . import views

urlpatterns = [
    path('', views.about_page, name='about'),
    path('api/search/', views.search_members, name='search_members'),

    path('manage/', views.manage_team, name='manage_team'),
    path('manage/add/', views.add_member, name='add_member'),
    path('manage/edit/<int:pk>/', views.edit_member, name='edit_member'),
    path('manage/delete/<int:pk>/', views.delete_member, name='delete_member'),
]
