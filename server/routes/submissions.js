const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // We'll need to create/verify this middleware
const Submission = require('../models/Submission');
const Curriculum = require('../models/Curriculum');

// Middleware to check if user is Admin
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Access denied. Admins only.' });
    }
    next();
};

// @route   POST /api/submissions
// @desc    Upload a submission (Institute)
// @access  Private (Institute)
router.post('/', auth, async (req, res) => {
    const { curriculumId, fileUrl } = req.body;

    try {
        const submission = new Submission({
            institute: req.user.id,
            curriculum: curriculumId,
            fileUrl
        });

        await submission.save();
        res.json(submission);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/submissions/my
// @desc    Get logged-in institute's submissions
// @access  Private
router.get('/my', auth, async (req, res) => {
    try {
        const submissions = await Submission.find({ institute: req.user.id })
            .populate('curriculum', 'title version');
        res.json(submissions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/submissions/admin/all
// @desc    Get all submissions (Admin)
// @access  Private (Admin)
router.get('/admin/all', auth, isAdmin, async (req, res) => {
    try {
        const submissions = await Submission.find()
            .populate('institute', 'name instituteCode email')
            .populate('curriculum', 'title version');
        res.json(submissions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/submissions/:id
// @desc    Update submission status/feedback (Admin)
// @access  Private (Admin)
router.put('/:id', auth, isAdmin, async (req, res) => {
    const { status, feedback } = req.body;

    // Build update object
    const updateFields = {};
    if (status) updateFields.status = status;
    if (feedback) updateFields.feedback = feedback;

    try {
        let submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });

        submission = await Submission.findByIdAndUpdate(
            req.params.id,
            { $set: updateFields },
            { new: true }
        );

        res.json(submission);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
