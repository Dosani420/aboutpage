from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from .models import CompanyInfo, TeamMember
from .forms import TeamMemberForm


def about_page(request):
    """Main about page — shows company info + team members."""
    company = CompanyInfo.objects.first()
    members = TeamMember.objects.all()
    roles = TeamMember.objects.values_list('role', flat=True).distinct()

    context = {
        'company': company,
        'members': members,
        'roles': roles,
    }
    return render(request, 'about.html', context)


def search_members(request):
    query = request.GET.get('q', '').strip()
    role = request.GET.get('role', '').strip()

    members = TeamMember.objects.all()

    if query:
        members = members.filter(name__icontains=query)
    if role:
        members = members.filter(role=role)

    
    data = []
    for m in members:
        data.append({
            'id': m.id,
            'name': m.name,
            'role': m.get_role_display(),
            'role_key': m.role,
            'bio': m.bio,
            'image': m.image,
            'linkedin': m.linkedin,
            'github': m.github,
        })

    return JsonResponse({'members': data})



@login_required
def manage_team(request):
    members = TeamMember.objects.all()
    form = TeamMemberForm()

    context = {
        'members': members,
        'form': form,
    }
    return render(request, 'manage_team.html', context)


@login_required
def add_member(request):
    """Handle adding a new team member."""
    if request.method == 'POST':
        form = TeamMemberForm(request.POST)
        if form.is_valid():
            form.save()
    return redirect('manage_team')


@login_required
def edit_member(request, pk):
    member = get_object_or_404(TeamMember, pk=pk)

    if request.method == 'POST':
        form = TeamMemberForm(request.POST, instance=member)
        if form.is_valid():
            form.save()
            return redirect('manage_team')
    else:
        form = TeamMemberForm(instance=member)

    return render(request, 'edit_member.html', {'form': form, 'member': member})


@login_required
def delete_member(request, pk):
    member = get_object_or_404(TeamMember, pk=pk)
    if request.method == 'POST':
        member.delete()
    return redirect('manage_team')
