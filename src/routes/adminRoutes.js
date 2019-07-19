var express = require('express');
var adminRouter = express.Router();

var router = function () {

    var adminController = require('../controllers/adminController');

    adminRouter.route('/user/:user')
        .get(adminController.delUser);

    adminRouter.route('/asset/:id')
        .delete(adminController.delAsset);

    adminRouter.route('/user/')
        .post(adminController.addUser);

    adminRouter.route('/console')
        .get(adminController.getAdmin);
    
    adminRouter.route('/login')
        .post(adminController.postAdmin);
     
    adminRouter.route('/login')
        .get(adminController.getLogin);

    adminRouter.route('/')
        .get(adminController.getLogin);
    
    return adminRouter;
};

module.exports = router; 
