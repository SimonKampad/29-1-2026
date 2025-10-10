const mongoose = require('mongoose');

const cropTaskSchema = new mongoose.Schema({
    crop_id: { type: String, required: true },
    task_name: { type: String, required: true },
    days_after_sowing: { type: Number, required: true },
    task_description: String,
    task_type: { 
        type: String, 
        enum: ['Fertilizer', 'Irrigation', 'Pest Control', 'Weeding', 'Harvesting', 'Default'] 
    }
});

const CropTask = mongoose.model('CropTask', cropTaskSchema);

module.exports = CropTask;


