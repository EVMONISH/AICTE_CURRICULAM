const express = require('express');
const router = express.Router();
const Curriculum = require('../models/Curriculum');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Get all public curricula (Public Access)
router.get('/', async (req, res) => {
    try {
        const curricula = await Curriculum.find({ isPublic: true }).populate('createdBy', 'name');
        res.json(curricula);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Get ALL curricula (Admin only - includes drafts)
router.get('/all', auth, admin, async (req, res) => {
    try {
        const curricula = await Curriculum.find().populate('createdBy', 'name');
        res.json(curricula);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Create new curriculum (Admin Only)
router.post('/', auth, admin, async (req, res) => {
    try {
        const newCurriculum = new Curriculum({
            ...req.body,
            createdBy: req.user.id
        });
        const curriculum = await newCurriculum.save();
        res.json(curriculum);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Get single curriculum (Public if isPublic=true, else Admin only)
router.get('/:id', async (req, res) => {
    try {
        const curriculum = await Curriculum.findById(req.params.id);
        if (!curriculum) return res.status(404).json({ msg: 'Curriculum not found' });

        if (curriculum.isPublic) {
            return res.json(curriculum);
        }

        // If private, check for Admin token manually
        const token = req.header('x-auth-token');
        if (!token) return res.status(403).json({ msg: 'Access denied' });

        try {
            const jwt = require('jsonwebtoken'); // Lazy load or move to top
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (decoded.user.role !== 'admin') {
                return res.status(403).json({ msg: 'Access denied' });
            }
            res.json(curriculum);
        } catch (err) {
            return res.status(401).json({ msg: 'Invalid token' });
        }
    } catch (err) {
        if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Curriculum not found' });
        res.status(500).send('Server Error');
    }
});

// Update curriculum (Admin Only)
router.put('/:id', auth, admin, async (req, res) => {
    try {
        let curriculum = await Curriculum.findById(req.params.id);
        if (!curriculum) return res.status(404).json({ msg: 'Curriculum not found' });

        // Prevent updating _id or createdBy
        const { _id, createdBy, __v, createdAt, updatedAt, ...updateData } = req.body;

        curriculum = await Curriculum.findByIdAndUpdate(req.params.id, { $set: updateData }, { new: true });
        res.json(curriculum);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete curriculum (Admin Only)
router.delete('/:id', auth, admin, async (req, res) => {
    try {
        let curriculum = await Curriculum.findById(req.params.id);
        if (!curriculum) return res.status(404).json({ msg: 'Curriculum not found' });

        await Curriculum.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Curriculum removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
