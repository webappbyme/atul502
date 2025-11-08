// Form handling for appointment and contact forms

document.addEventListener('DOMContentLoaded', function() {
    // Date and time handling for appointment form
    const appointmentDate = document.getElementById('appointment-date');
    const appointmentTime = document.getElementById('appointment-time');
    
    if (appointmentDate) {
        // Set minimum date to today
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        appointmentDate.min = `${yyyy}-${mm}-${dd}`;
        
        // Set maximum date to 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(today.getMonth() + 3);
        const maxYYYY = maxDate.getFullYear();
        const maxMM = String(maxDate.getMonth() + 1).padStart(2, '0');
        const maxDD = String(maxDate.getDate()).padStart(2, '0');
        appointmentDate.max = `${maxYYYY}-${maxMM}-${maxDD}`;
    }
    
    if (appointmentTime) {
        // Set time options (every 30 minutes during business hours)
        const startHour = 8; // 8 AM
        const endHour = 17; // 5 PM
        
        for (let hour = startHour; hour <= endHour; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                const option = document.createElement('option');
                option.value = timeString;
                option.textContent = formatTime(hour, minute);
                appointmentTime.appendChild(option);
            }
        }
    }
    
    // Service selection handling
    const serviceSelect = document.getElementById('service');
    const otherService = document.getElementById('other-service');
    
    if (serviceSelect && otherService) {
        serviceSelect.addEventListener('change', function() {
            if (this.value === 'other') {
                otherService.style.display = 'block';
                otherService.setAttribute('required', 'required');
            } else {
                otherService.style.display = 'none';
                otherService.removeAttribute('required');
            }
        });
    }
    
    // Form submission handling with AJAX simulation
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // This would be replaced with actual form submission in production
            e.preventDefault();
            
            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Submitting...';
            submitButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                
                // Show success message
                if (typeof showNotification === 'function') {
                    showNotification('Your information has been submitted successfully. We will contact you soon!', 'success');
                }
                
                // Reset form
                form.reset();
                
                // Hide other service field if shown
                if (otherService) {
                    otherService.style.display = 'none';
                }
            }, 1500);
        });
    });
    
    // Helper function to format time for display
    function formatTime(hour, minute) {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
    }
});