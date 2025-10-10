const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    // Link to the farmer who performed the activity.
    // I'm assuming you have a User model and can get the user's ID from the request.
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // The name of your User model
        required: true
    },
    activityType: {
        type: String,
        required: true,
        enum: ['SOWING', 'IRRIGATION', 'FERTILIZER', 'PESTICIDE', 'PEST_SIGHTING', 'DISEASE_SIGHTING', 'HARVEST', 'EXPENSE']
    },
    activityDate: {
        type: Date,
        default: Date.now
    },
    description: {
        type: String,
        trim: true
    },
    materialName: { // e.g., 'Urea', 'Neem Oil'
        type: String,
        trim: true
    },
    quantity: {
        type: Number
    },
    unit: { // e.g., 'kg', 'L', 'hours'
        type: String
    },
    // For future implementation with file uploads (e.g., using Multer)
    photoUrl: {
        type: String
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const Activity = mongoose.model('Activity', activitySchema);

module.exports = Activity;