// Drag and drop functionality for skills
const skillsList = document.getElementById('skillsList');
let draggedElement = null;

// Add drag event listeners to all skill tags
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('dragstart', handleDragStart);
    tag.addEventListener('dragend', handleDragEnd);
});

skillsList.addEventListener('dragover', handleDragOver);
skillsList.addEventListener('drop', handleDrop);

function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const afterElement = getDragAfterElement(skillsList, e.clientY);
    if (afterElement == null) {
        skillsList.appendChild(draggedElement);
    } else {
        skillsList.insertBefore(draggedElement, afterElement);
    }
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.skill-tag:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// CV file upload handling
document.getElementById('cvFile').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const uploadArea = document.querySelector('.cv-upload');
        uploadArea.innerHTML = `
            <div class="cv-upload-icon">✓</div>
            <div class="cv-upload-text">
                <strong>File uploaded: ${file.name}</strong><br>
                <small>Click to change file</small>
            </div>
        `;
        uploadArea.style.borderColor = '#64D8CB';
        uploadArea.style.backgroundColor = 'rgba(100, 216, 203, 0.1)';
    }
});

// Form submission
document.getElementById('jobApplicationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get skills ranking
    const skillsRanking = Array.from(document.querySelectorAll('.skill-tag')).map(tag => tag.textContent);
    
    // Collect all form data
    const formData = new FormData(this);
    const applicationData = {
        skills_ranking: skillsRanking,
        form_data: Object.fromEntries(formData)
    };
    
    // Here you would typically send the form data to your server
    console.log('Application Data:', applicationData);
    
    // Show success message (replace with your own success handling)
    alert('Application submitted successfully!');
    
    // You can replace the alert with your own success handling, such as:
    // - Redirect to a success page
    // - Show a success modal
    // - Send data to your backend API
    
    // Example API call (uncomment and modify as needed):
    /*
    fetch('/api/submit-application', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(applicationData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Handle success
            window.location.href = '/application-success';
        } else {
            // Handle error
            alert('Error submitting application. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error submitting application. Please try again.');
    });
    */
});