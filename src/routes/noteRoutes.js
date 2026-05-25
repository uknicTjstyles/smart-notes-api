const express = require('express');
const router = express.Router();

const { createNote } = require('../controllers/noteController');
router.post('/', createNote);
module.exports = router;
// mongodb+srv://<db_username>:<db_password>@notes-app-cluster.nndthgu.mongodb.net/