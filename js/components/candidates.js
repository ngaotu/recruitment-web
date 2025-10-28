//  Candidate data

// get candidates from local storage
const getCandidatesFromStorage = () =>{
    const data = localStorage.getItem('candidates');
    return data ? JSON.parse(data) : [];
}

const saveCandidatesToStorage = (candidates) =>{
    localStorage.setItem('candidates', JSON.stringify(candidates));
}

// Fetch data from JSON file
const fetchDataFromJSON = async () => {
    try {
        const response = await fetch('./js/candidate-data.json');
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('Error loading data from JSON:', error);
        return null;
    }
}

// Load data
const loadInitialData = async () => {
    const data = await fetchDataFromJSON();
    if (data) {
        saveCandidatesToStorage(data);
    }
}

// Refresh dữ liệu và render lại table
const refreshData = async () => {
    const data = await fetchDataFromJSON();
    if (data) {
        saveCandidatesToStorage(data);
        renderCandidatesTable();
        return true;
    }
    return false;
}
// Render table headers (chỉ render một lần)
const renderTableHeaders = () => {
    const thead = document.querySelector('.job-table thead');
    if (!thead) return;
    
    const allCandidates = getCandidatesFromStorage();
    if (allCandidates.length === 0) return;
    
    const tableKeys = Object.keys(allCandidates[0]);
    thead.innerHTML = '';
    
    tableKeys.forEach((key, index) => {
        const th = document.createElement('th');
        if (key == 'id') {
            th.innerHTML = `<input type="checkbox">`;
        } else {
            th.textContent =  key;
        }
        thead.appendChild(th);
    });
}
// Render table rows
const renderTableRows = (candidates) => {
    const tbody = document.querySelector('.job-table tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    candidates.forEach((candidate, index) => {
        const row = document.createElement('tr');
        
        // Tạo checkbox cho cột đầu tiên
        const checkboxTd = document.createElement('td');
        checkboxTd.innerHTML = `<input type="checkbox" name="candidate-${candidate.id}">`;
        row.appendChild(checkboxTd);
        
        Object.keys(candidate).forEach((key) => {
            if (key !== 'id') {
                const td = document.createElement('td');
                let value = candidate[key];
                
                // Format dates
                if ((key === 'applyDate' || key === 'dateOfBirth' || key === 'startDate' || key === 'endDate') && value) {
                    value = new Date(value).toLocaleDateString('vi-VN');
                }
                
                td.textContent = value || '';
                row.appendChild(td);
            }
        });
        tbody.appendChild(row);
    });
}

// Render candidates table với pagination
const renderCandidatesTable = (candidatesToRender = null) => {
    const allCandidates = getCandidatesFromStorage();
    const candidates = candidatesToRender || allCandidates;
    const tbody = document.querySelector('.job-table tbody');
    const paginationContainer = document.getElementById('paginationContainer');
    
    if (!tbody || candidates.length === 0) return;
    
    // Render headers nếu chưa có
    renderTableHeaders();
    
    if (window.pagination) {
        // Remove old pagination
        paginationContainer.innerHTML = '';
        
        const pagination = new window.pagination({
            container: paginationContainer,
            dataSource: candidates,
            pageSize: 10, // Hiển thị 10 ứng viên mỗi trang để có scroll
            callback: function(data, pagination) {
                // Render data cho trang hiện tại
                renderTableRows(data);
            }
        });
    } else {
        // Fallback: render tất cả nếu pagination.js không load được
        renderTableRows(candidates);
    }
}


export {getCandidatesFromStorage, saveCandidatesToStorage, loadInitialData, renderCandidatesTable, refreshData, fetchDataFromJSON, renderTableHeaders, renderTableRows};