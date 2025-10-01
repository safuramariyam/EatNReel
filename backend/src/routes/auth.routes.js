const express = require('express');
const router = express.Router();
const { registerUser, loginUser ,loginFoodPartner,logoutFoodPartner,registerFoodPartner} = require('../controller/auth.controller');
const { logoutUser } = require('../controller/auth.controller');

// Define routes
// User routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);

// Food Partner routes can be added similarly
router.post('/foodpartner/register', registerFoodPartner);
router.post('/foodpartner/login', loginFoodPartner);
router.get('/foodpartner/logout', logoutFoodPartner);

module.exports = router;