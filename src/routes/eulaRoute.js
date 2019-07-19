var express = require('express');
var eulaRouter = express.Router();

var router = function(nav) {
    
    var eulaController = require('../controllers/eulaController');
    
    eulaRouter.route('/eula')
        .get(eulaController.getEula);
    
    eulaRouter.route('/eula')
        .post(eulaController.postEula);
    
    return eulaRouter;
};

module.exports = router;