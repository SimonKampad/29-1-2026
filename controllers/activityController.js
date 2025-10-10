const Activity = require('../models/activityModel');

// @desc    Display the form to log a new activity
// @route   GET /activity/log
exports.renderLogActivityForm = (req, res) => {
    // This function is now simple again. It just prepares the date for the form.
    const today = new Date().toISOString().split('T')[0];
    res.render('logActivity', { 
        pageTitle: 'Log New Activity', 
        today: today 
    });
};

// @desc    Save a new activity log to the database
// @route   POST /activity/log
exports.saveActivityLog = async (req, res) => {
    try {
        const farmerId = req.user.id; // Your user ID source

        const { activityType, activityDate, description, materialName, quantity, unit } = req.body;

        if (!activityType || !activityDate) {
            return res.status(400).send('Activity Type and Date are required.');
        }

        const newActivity = new Activity({ farmerId, activityType, activityDate, description, materialName, quantity, unit });
        await newActivity.save();

        // IMPORTANT: After saving, redirect to the history page to see the new entry.
        res.redirect('/activity/history');

    } catch (error) {
        console.error('Error saving activity:', error);
        res.status(500).send('Server error while saving activity.');
    }
};

// @desc    Get and display all activities for a farmer on a separate page
// @route   GET /activity/history
exports.getActivityHistory = async (req, res) => {
    try {
        const farmerId = req.user.id; // Your user ID source

        // Find all activities for this farmer, sorted by most recent first
        const activities = await Activity.find({ farmerId: farmerId }).sort({ activityDate: -1 });

        res.render('activityHistory', {
            pageTitle: 'Activity History',
            activities: activities
        });

    } catch (error) {
        console.error('Error fetching activity history:', error);
        res.status(500).send('Server error');
    }
};