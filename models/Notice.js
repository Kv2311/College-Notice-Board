const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true,
        enum: ['Academics', 'Examinations', 'Placements', 'Events']
    }

}, { timestamps: true });

const Notice = mongoose.model('Notice', noticeSchema);

module.exports = Notice;