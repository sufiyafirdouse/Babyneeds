/* ============================================
   BabyNeeds — Main Application JS
   Shared functionality across all pages
   ============================================ */

// ============ SIDEBAR ============
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger');
    const sidebarClose = document.getElementById('sidebarClose');
    const overlay = document.getElementById('overlay');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.add('active');
            overlay.classList.add('active');
        });
    }

    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }

    // Set active nav item
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
    const pageMap = { 'index': 'home', 'dashboard': 'home' };
    const pageKey = pageMap[currentPage] || currentPage;

    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.page === pageKey) {
            item.classList.add('active');
        }
    });
}

// ============ NOTIFICATIONS ============
function initNotifications() {
    const btn = document.getElementById('notificationBtn');
    const dropdown = document.getElementById('notificationDropdown');
    const markAllRead = document.getElementById('markAllRead');
    const notifList = document.getElementById('notifList');
    const notifBadge = document.getElementById('notifBadge');

    if (!btn || !dropdown) return;

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== btn) {
            dropdown.classList.remove('active');
        }
    });

    if (markAllRead) {
        markAllRead.addEventListener('click', () => {
            const notifications = BabyStorage.getAll('notifications');
            notifications.forEach(n => n.read = true);
            BabyStorage.set('notifications', notifications);
            renderNotifications();
        });
    }

    renderNotifications();
}

function renderNotifications() {
    const notifList = document.getElementById('notifList');
    const notifBadge = document.getElementById('notifBadge');
    if (!notifList) return;

    const notifications = BabyStorage.getAll('notifications');
    const unreadCount = notifications.filter(n => !n.read).length;

    if (notifBadge) {
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }

    notifList.innerHTML = notifications.map(n => `
        <div class="notif-item ${n.read ? 'read' : 'unread'}" data-id="${n.id}">
            <span class="notif-icon">${n.icon}</span>
            <div class="notif-content">
                <p class="notif-message">${n.message}</p>
                <span class="notif-time">${getTimeAgo(n.time)}</span>
            </div>
        </div>
    `).join('');

    notifList.querySelectorAll('.notif-item.unread').forEach(item => {
        item.addEventListener('click', () => {
            BabyStorage.update('notifications', item.dataset.id, { read: true });
            renderNotifications();
        });
    });
}

function getTimeAgo(timestamp) {
    if (!timestamp) return '';
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return BabyStorage.formatDate(timestamp.split('T')[0]);
}

// ============ HEADER BABY INFO ============
function initHeaderBabyInfo() {
    const babyName = document.getElementById('headerBabyName');
    const babyAge = document.getElementById('headerBabyAge');

    if (babyName || babyAge) {
        const profile = BabyStorage.get('babyProfile');
        if (babyName && profile) babyName.textContent = profile.name || 'Baby';
        if (babyAge) babyAge.textContent = BabyStorage.getBabyAge();
    }
}

// ============ TOAST NOTIFICATIONS ============
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="${icons[type] || icons.info}"></i>
        <span>${message}</span>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => removeToast(toast));

    setTimeout(() => removeToast(toast), 4000);
}

function removeToast(toast) {
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
}

// ============ MODAL HELPERS ============
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// ============ SEARCH ============
function initSearch() {
    const searchInput = document.querySelector('.header-search input');
    if (!searchInput) return;

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim().toLowerCase();
            if (!query) return;

            const pages = {
                'feeding': 'feeding.html', 'feed': 'feeding.html', 'bottle': 'feeding.html', 'breastfeed': 'feeding.html',
                'diaper': 'diaper.html', 'nappy': 'diaper.html',
                'sleep': 'sleep.html', 'nap': 'sleep.html',
                'growth': 'growth.html', 'weight': 'growth.html', 'height': 'growth.html',
                'health': 'health.html', 'doctor': 'health.html',
                'vaccine': 'vaccination.html', 'vaccination': 'vaccination.html',
                'reminder': 'reminders.html', 'alarm': 'reminders.html',
                'milestone': 'milestones.html', 'first': 'milestones.html',
                'shop': 'shop.html', 'buy': 'shop.html', 'product': 'shop.html',
                'tip': 'tips.html', 'advice': 'tips.html', 'parenting': 'tips.html',
                'setting': 'settings.html', 'profile': 'baby.html', 'baby': 'baby.html',
                'home': 'index.html', 'dashboard': 'index.html'
            };

            for (const [keyword, page] of Object.entries(pages)) {
                if (query.includes(keyword)) {
                    window.location.href = page;
                    return;
                }
            }

            showToast('No matching page found. Try searching for feeding, sleep, diaper, etc.', 'info');
        }
    });
}

// ============ ANIMATIONS ============
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.stat-card, .info-card, .content-card, .tip-card, .product-card, .timeline-item, .milestone-card, .reminder-card, .vaccine-card').forEach(el => {
        observer.observe(el);
    });
}

// ============ UTILITY FUNCTIONS ============
function formatMinutesToHours(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
}

function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// ============ INITIALIZE ON DOM READY ============
document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initNotifications();
    initHeaderBabyInfo();
    initSearch();
    initModals();
    setTimeout(initAnimations, 100);
});
