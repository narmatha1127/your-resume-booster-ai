const express = require('express');
const router = express.Router();
const { analyzeGitHub } = require('../controllers/githubController');
const { protect } = require('../middleware/auth');

router.post('/analyze', protect, analyzeGitHub);

module.exports = router;