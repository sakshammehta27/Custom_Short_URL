const express = require('express');
const {handleusersignup,handleuserlogin} = require('../controllers/user');
const router = express.Router(); 
const User = require('../models/user');

 router.post("/",handleusersignup);
 router.post("/login",handleuserlogin);
module.exports = router; 