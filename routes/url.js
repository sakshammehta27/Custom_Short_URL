const express = require('express');
const router = express.Router(); 
const {handlegenerateShortUrl,handleAnalytics} = require('../controllers/url'); 

router.post('/',handlegenerateShortUrl);
router.get('/analytics/:shortid',handleAnalytics); 
module.exports = router; 