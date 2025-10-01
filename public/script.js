// Configuration - Replace with your actual n8n webhook URL
const WEBHOOK_URL = 'https://n8n.ai-automation-wave.org/webhook/job-description';

// DOM elements
const form = document.getElementById('jobForm');
const submitBtn = document.querySelector('.submit-btn');
const btnText = document.querySelector('.btn-text');
const btnLoading = document.querySelector('.btn-loading');
const statusMessage = document.getElementById('statusMessage');

// Form submission handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const jobDescription = formData.get('jobDescription').trim();
    
    // Validate required fields
    if (!jobDescription) {
        showMessage('Please enter a job description.', 'error');
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    hideMessage();
    
    try {
        // Prepare data for webhook - only send job_description
        const payload = {
            job_description: jobDescription
        };
        
        // Send to webhook
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (response.ok) {
            showMessage('Job description submitted successfully!', 'success');
            form.reset(); // Clear the form
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
    } catch (error) {
        console.error('Error submitting job description:', error);
        
        // More detailed error message
        let errorMessage = 'Failed to submit job description. ';
        if (error.message.includes('Failed to fetch')) {
            errorMessage += 'Network error - please check your internet connection and webhook URL.';
        } else if (error.message.includes('HTTP error')) {
            errorMessage += `Server error: ${error.message}`;
        } else {
            errorMessage += `Error: ${error.message}`;
        }
        
        showMessage(errorMessage, 'error');
    } finally {
        setLoadingState(false);
    }
});

// Set loading state
function setLoadingState(loading) {
    if (loading) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    } else {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

// Show status message
function showMessage(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            hideMessage();
        }, 5000);
    }
}

// Hide status message
function hideMessage() {
    statusMessage.style.display = 'none';
}

// Character count for job description
const jobDescriptionTextarea = document.getElementById('jobDescription');
const charCount = document.createElement('div');
charCount.className = 'char-count';
charCount.style.cssText = 'font-size: 0.9rem; color: #6b7280; text-align: right; margin-top: 5px;';
jobDescriptionTextarea.parentNode.appendChild(charCount);

function updateCharCount() {
    const count = jobDescriptionTextarea.value.length;
    charCount.textContent = `${count} characters`;
}

jobDescriptionTextarea.addEventListener('input', updateCharCount);
updateCharCount(); // Initial count

// Check if webhook URL is configured
if (WEBHOOK_URL === 'YOUR_N8N_WEBHOOK_URL_HERE') {
    console.warn('⚠️ Please configure your n8n webhook URL in script.js');
    showMessage('⚠️ Webhook URL not configured. Please update script.js with your n8n webhook URL.', 'error');
}
