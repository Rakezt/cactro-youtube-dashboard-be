const express = require('express');
const router = express.Router();
const { getVideo, updateVideo } = require('../controller/videoController');

router.get('/:id', getVideo);
router.put('/:id', updateVideo);

module.exports = router;
