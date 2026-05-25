const Note = require('../models/Notes');

const createNote = async (req, res) => {
    try {
        const { title, content, tags } = req.body;
        const note = await Note.create({ title, content, tags });
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to create note", error: error.message });
    }
};
const getNotes = async (req,res) => {
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch notes", error: error.message });
    }
};
const getSingleNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch note", error: error.message });
    }
};
const updatedNote = async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: "Failed to update note", error: error.message });
    }
};
const deleteNote = async (req, res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete note", error: error.message });
    }
}

module.exports = {
    createNote,
    getNotes,
    getSingleNote,
    updatedNote,
    deleteNote
}