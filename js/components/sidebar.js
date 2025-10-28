// Toggle sidebar function
const toggleSidebar = () => {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        // Lưu trạng thái vào localStorage
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
        updateSidebarIcon(isCollapsed);
    }
}

// Update icon của button thu gọn
const updateSidebarIcon = (isCollapsed) => {
    const icon = document.querySelector('.btn-collapse i');
    if (icon) {
        icon.className = isCollapsed 
            ? 'fa-solid fa-arrow-right' 
            : 'fa-solid fa-arrow-left';
    }
    // Update text
    const btn = document.querySelector('.btn-collapse');
    if (btn) {
        const text = btn.querySelector('.sidebar-footer-text');
        console.log("text",text);
        if (text) {
            text.textContent = isCollapsed ? '' : 'Thu gọn';
        }
    }
}

// Load trạng thái sidebar khi trang load
const initSidebar = () => {
    const sidebar = document.querySelector('.sidebar');
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    
    if (sidebar && isCollapsed) {
        sidebar.classList.add('collapsed');
        updateSidebarIcon(true);
    }
}

// Initialize khi DOM ready
document.addEventListener('DOMContentLoaded', initSidebar);