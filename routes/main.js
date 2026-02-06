const express = require('express')
const {login,dashboard} = require('../controllers/main.js')
const router = express.Router();
const authenticationMidddleware = require('../middleware/auth.js')
router.route('/dashboard').get(authenticationMidddleware, dashboard)
router.route('/login').post(login)

module.exports  = router