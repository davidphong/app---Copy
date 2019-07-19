var express = require('express');
var assetRouter = express.Router();


var router = function () {

    var assetController = require('../controllers/assetController');
    
    assetRouter.route('/upload')
        .post(assetController.uploadAsset);

    assetRouter.route('/upload')
        .get(assetController.getUpload);
    
    assetRouter.route('/')
        .get(assetController.getAssets);
    
    assetRouter.route('/:id')
        .get(assetController.getAsset);

    assetRouter.route('/delete/:id')
        .get(assetController.delAsset);
    
    assetRouter.route('/search/')
        .post(assetController.searchAssets);
    
    assetRouter.route('/thumbnails/:id')
        .get(assetController.getThumbnail);
    
    return assetRouter;
};

module.exports = router;
