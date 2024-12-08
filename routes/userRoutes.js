const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/api/register', userController.register);
router.post('/api/login', userController.login); 
router.post('/e_commerce/users', userController.createUser);
router.get('/e_commerce/users', userController.getAllUsers);
router.put('/e_commerce/users/:id', userController.updateUser);
router.delete('/e_commerce/users/:id', userController.deleteUser);
router.get('/e_commerce/check-login', userController.checkLoginStatus);

module.exports = router;