document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Booking Form Handling
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        // Set default date to today
        const dateInput = document.getElementById('appointmentDate');
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
        dateInput.min = today;

        // Update summary when inputs change
        const summaryDate = document.getElementById('summaryDate');
        const summaryTime = document.getElementById('summaryTime');

        dateInput.addEventListener('change', (e) => {
            summaryDate.textContent = e.target.value || 'Select a date';
        });

        const timeSlots = document.querySelectorAll('input[name="timeSlot"]');
        timeSlots.forEach(slot => {
            slot.addEventListener('change', (e) => {
                summaryTime.textContent = e.target.value;
            });
        });

        // Handle Submission
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                date: document.getElementById('appointmentDate').value,
                time: document.querySelector('input[name="timeSlot"]:checked').value,
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value
            };

            // Save to localStorage to simulate persistence
            localStorage.setItem('bookingData', JSON.stringify(formData));

            // Redirect to confirmation
            window.location.href = 'confirmation.html';
        });
    }

    // Confirmation Page Handling
    if (window.location.pathname.includes('confirmation.html')) {
        const bookingData = JSON.parse(localStorage.getItem('bookingData'));

        if (bookingData) {
            document.getElementById('confirmDate').textContent = bookingData.date;
            document.getElementById('confirmTime').textContent = bookingData.time;
            document.getElementById('confirmName').textContent = bookingData.name;
            document.getElementById('confirmEmail').textContent = bookingData.email;
        }
    }
});
