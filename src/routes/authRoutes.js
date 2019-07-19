var express = require('express');
var authRouter = express.Router();

var router = function (nav) {
    
    var authController = require('../controllers/authController');
    
    authRouter.route('/signUp')
        .post(authController.signUp); 
    
    authRouter.route('/signUp')
        .get(authController.getSignUp); 
    
    authRouter.route('/login')
        .post(authController.login);

    authRouter.route('/login')
        .get(authController.getLogin);
    
    authRouter.route('/profile')
        .get(authController.getProfile);
    
    authRouter.route('/changePassword')
        .get(authController.changePassword);
    
    return authRouter;
};

module.exports = router;
