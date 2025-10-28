import { renderCandidatesTable } from './components/candidates.js';
import { getCandidatesFromStorage } from './components/candidates.js';
import { loadInitialData } from './components/candidates.js';

// Add event listener to the document
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('addCandidateModal');
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                window.closeModal();
            }
        });
    }
    
    // Open modal when clicking "Thêm ứng viên" button
    const addCandidateBtn = document.querySelector('.btn-primary');
    if (addCandidateBtn) {
        addCandidateBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.openModal();
        });
    }
    
    // Refresh data 
   
    
    // Load data from JSON file
    loadInitialData().then(() => {
        renderCandidatesTable();
        console.log('Danh sách ứng viên:', getCandidatesFromStorage());
    });
    
});




