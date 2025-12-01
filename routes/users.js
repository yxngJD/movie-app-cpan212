// routes/users.js
const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');

router.get('/register', userCtrl.showRegister);
router.post('/register', userCtrl.register);
router.get('/login', userCtrl.showLogin);
router.post('/login', userCtrl.login);
router.get('/logout', userCtrl.logout);

module.exports = router;
