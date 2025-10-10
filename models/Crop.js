const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
    crop_id: { type: String, required: true, unique: true },
    crop_name: { type: String, required: true },
    variety: String,
    avg_duration_days: Number
});

const Crop = mongoose.model('Crop', cropSchema);

module.exports = Crop;


