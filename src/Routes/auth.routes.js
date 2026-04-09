const express = require('express')
const authController =  require('../Controller/auth.controller')
const router = express.Router()
//post /api/auth/register
router.post('/register',authController.register)

//post /api/auth/login
router.post('/login',authController.Login)

module.exports = router