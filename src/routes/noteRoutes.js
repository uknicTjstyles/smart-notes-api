const express = require('express');
const router = express.Router();

const { createNote, getNotes,getSingleNote, updatedNote, deleteNote } = require('../controllers/noteController');
router.post('/', createNote);
router.get('/', getNotes);
router.get('/:id', getSingleNote);
router.patch('/:id', updatedNote)
router.delete('/:id', deleteNote);
module.exports = router;
