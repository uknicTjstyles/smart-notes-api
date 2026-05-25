const Note = require('../models/Notes');

const createNote = async (req, res) => {
    try {
        const { title, content, tags } = req.body;
        const note = await Note.create({ title, content, tags });
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to create note", error: error.message });
    }
}

module.exports = {
    createNote
}