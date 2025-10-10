const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

// Route to display the log form
router.get('/log', activityController.renderLogActivityForm);

// Route to handle saving a new activity log
router.post('/log', activityController.saveActivityLog);

// Route to display the history page
router.get('/history', activityController.getActivityHistory);

module.exports = router;