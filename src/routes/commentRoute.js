var express = require('express');
var commentRouter = express.Router();

var router = function(nav) {
    
    var commentController = require('../controllers/commentController');
    
    commentRouter.route('/Comments')
        .get(commentController.getComments);
    
    commentRouter.route('/Comments')
        .post(commentController.postComment);
    
    return commentRouter;
};

module.exports = router;