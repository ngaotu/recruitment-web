//  Modal functions

const openModal = () => {
    const modal = document.getElementById('addCandidateModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Sử dụng setTimeout để đợi modal hiển thị xong trước khi focus
        setTimeout(() => {
            const nameInput = document.querySelector('input[name="name"]');
            if (nameInput) {
                nameInput.focus();
            }
        }, 100);
    }
}

// Close modal when clicking outside
const closeModal = () => {
    const modal = document.getElementById('addCandidateModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
        
        // Reset form khi đóng modal
        const form = document.getElementById('candidateForm');
        if (form) {
            form.reset();
        }
    }
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;