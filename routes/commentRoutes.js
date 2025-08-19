const express = require('express');
const router = express.Router();
const {
  addComment,
  replyComment,
  deleteComment,
} = require('../controller/commentController');

router.post('/:id', addComment);
router.post('/reply/:commentId', replyComment);
router.delete('/:commentId', deleteComment);

module.exports = router;
