const mongoose = require('mongoose');

const CurriculumSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    semester: {
        type: Number,
        required: true
    },
    subjects: [{
        code: String,
        name: String,
        credits: Number,
        hours: Number,
        description: String,
        objectives: [String]
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isPublic: {
        type: Boolean,
        default: false
    },
    version: {
        type: String,
        default: '1.0'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Curriculum', CurriculumSchema);
