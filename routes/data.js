const express = require('express');
const router = express.Router();
const Data = require('../models/Data');

//get all data
router.get('/', async (req, res) => {
    try {
        const data = await Data.find().sort({ date: -1 });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//Add new data
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    //simple validation
    if (!name || !email || !message) {
        return res.status(400).json({ message: 'please enter all fields' });
    }
    try {
        const newData = new Data({
            name,
            email,
            message
        });
        const savedData = await newData.save();
        res.json(savedData);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;