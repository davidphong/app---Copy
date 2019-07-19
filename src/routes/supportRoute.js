var express = require('express');
var supportRouter = express.Router();

var router = function(nav) {
    
    var supportController = require('../controllers/supportController');
    
    supportRouter.route('/chat')
        .get(supportController.loadSupport);
    
    return supportRouter;
    
};

module.exports = router;