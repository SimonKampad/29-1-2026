document.addEventListener('DOMContentLoaded', () => {
    const activityGrid = document.getElementById('activity-grid');
    const activityForm = document.getElementById('activity-form');
    const activityTypeInput = document.getElementById('activityTypeInput');

    const materialFields = document.getElementById('material-fields');

    // Get all activity icons
    const icons = activityGrid.querySelectorAll('.activity-icon');

    activityGrid.addEventListener('click', (event) => {
        const clickedIcon = event.target.closest('.activity-icon');

        if (clickedIcon) {
            // Remove 'selected' class from all other icons
            icons.forEach(icon => icon.classList.remove('selected'));
            // Add 'selected' class to the clicked icon
            clickedIcon.classList.add('selected');

            const activityType = clickedIcon.dataset.type;

            // Set the value of the hidden input
            activityTypeInput.value = activityType;

            // Show the form
            activityForm.classList.remove('hidden');

            // Show/hide specific fields based on activity type
            if (['FERTILIZER', 'PESTICIDE', 'SOWING', 'HARVEST'].includes(activityType)) {
                materialFields.classList.remove('hidden');
            } else {
                materialFields.classList.add('hidden');
            }

            // Scroll the form into view for a better mobile experience
            activityForm.scrollIntoView({ behavior: 'smooth' });
        }
    });
});