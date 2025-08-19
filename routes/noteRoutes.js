const express = require('express');
const router = express.Router();
const { addNote, getNotes } = require('../controller/noteController');

router.post('/', addNote);
router.get('/', getNotes);

module.exports = router;
