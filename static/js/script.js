// ===== Hamburger Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ===== Dark / Light Mode Toggle =====
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        themeToggle.textContent = isLight ? '☀️' : '🌙';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// ===== Scroll Animations (AOS-like) =====
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top < windowHeight - 80) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

// ===== Frontend Search & Filter (instant, no page reload) =====
const searchInput = document.getElementById('searchInput');
const roleFilter = document.getElementById('roleFilter');
const teamGrid = document.getElementById('teamGrid');

function filterCards() {
    if (!teamGrid) return;

    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const role = roleFilter ? roleFilter.value : '';
    const cards = teamGrid.querySelectorAll('.team-card');

    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.getAttribute('data-name') || '';
        const cardRole = card.getAttribute('data-role') || '';

        const matchesName = name.includes(query);
        const matchesRole = !role || cardRole === role;

        if (matchesName && matchesRole) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Show "no results" message if nothing matches
    let noResults = teamGrid.querySelector('.no-results-msg');
    if (visibleCount === 0) {
        if (!noResults) {
            noResults = document.createElement('p');
            noResults.className = 'no-members no-results-msg';
            noResults.textContent = 'No team members found.';
            teamGrid.appendChild(noResults);
        }
    } else if (noResults) {
        noResults.remove();
    }
}

if (searchInput) searchInput.addEventListener('input', filterCards);
if (roleFilter) roleFilter.addEventListener('change', filterCards);

// ===== Backend Search via Django API (for deeper queries) =====
// This is triggered when user presses Enter in the search box
if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim();
            const role = roleFilter ? roleFilter.value : '';

            // Build query string
            let url = '/api/search/?';
            if (query) url += 'q=' + encodeURIComponent(query) + '&';
            if (role) url += 'role=' + encodeURIComponent(role);

            fetch(url)
                .then(res => res.json())
                .then(data => {
                    renderMembersFromAPI(data.members);
                })
                .catch(err => console.error('Search error:', err));
        }
    });
}

function renderMembersFromAPI(members) {
    if (!teamGrid) return;

    // Remove existing cards but keep the no-results msg if any
    const existingMsg = teamGrid.querySelector('.no-results-msg');
    if (existingMsg) existingMsg.remove();

    teamGrid.querySelectorAll('.team-card').forEach(card => card.remove());

    if (members.length === 0) {
        const msg = document.createElement('p');
        msg.className = 'no-members no-results-msg';
        msg.textContent = 'No team members found.';
        teamGrid.appendChild(msg);
        return;
    }

    members.forEach(m => {
        const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}&background=10E888&color=05070A&size=300`;
        const card = document.createElement('div');
        card.className = 'team-card animate-on-scroll visible';
        card.setAttribute('data-role', m.role_key);
        card.setAttribute('data-name', m.name.toLowerCase());

        let socialHTML = '';
        if (m.linkedin) {
            socialHTML += `<a href="${m.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>`;
        }
        if (m.github) {
            socialHTML += `<a href="${m.github}" target="_blank" rel="noopener" aria-label="GitHub"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>`;
        }

        card.innerHTML = `
            <div class="card-image">
                <img src="${m.image || fallback}" alt="${m.name}" loading="lazy" onerror="this.src='${fallback}'">
                <div class="card-overlay">
                    <div class="social-links">${socialHTML}</div>
                </div>
            </div>
            <div class="card-info">
                <h3>${m.name}</h3>
                <span class="member-role">${m.role}</span>
                <p>${m.bio}</p>
            </div>
            <button class="view-profile-btn"
                data-name="${m.name}"
                data-role="${m.role}"
                data-bio="${m.bio}"
                data-image="${m.image || fallback}"
                data-linkedin="${m.linkedin || ''}"
                data-github="${m.github || ''}"
            >View Profile</button>
        `;

        teamGrid.appendChild(card);
    });

    // Re-attach modal events to new cards
    attachModalEvents();
}

// ===== Profile Modal =====
const modal = document.getElementById('profileModal');
const modalClose = document.getElementById('modalClose');

function openModal(data) {
    if (!modal) return;

    document.getElementById('modalName').textContent = data.name;
    document.getElementById('modalRole').textContent = data.role;
    document.getElementById('modalBio').textContent = data.bio;

    const img = document.getElementById('modalImage');
    const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=10E888&color=05070A&size=300`;
    img.src = data.image || fallback;
    img.alt = data.name;
    img.onerror = function () { this.src = fallback; };

    // Build social links
    const socialDiv = document.getElementById('modalSocial');
    socialDiv.innerHTML = '';
    if (data.linkedin) {
        socialDiv.innerHTML += `<a href="${data.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`;
    }
    if (data.github) {
        socialDiv.innerHTML += `<a href="${data.github}" target="_blank" rel="noopener">GitHub</a>`;
    }

    modal.classList.add('active');
}

function closeModal() {
    if (modal) modal.classList.remove('active');
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

function attachModalEvents() {
    document.querySelectorAll('.view-profile-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal({
                name: btn.dataset.name,
                role: btn.dataset.role,
                bio: btn.dataset.bio,
                image: btn.dataset.image,
                linkedin: btn.dataset.linkedin,
                github: btn.dataset.github,
            });
        });
    });
}

// Attach modal events on first load
attachModalEvents();
