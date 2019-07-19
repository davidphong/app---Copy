var assetController = function (nav) {

    var libxmljs = require('libxmljs');
    var sql = require('../sql/sql');
    var fs = require('fs');
    var path = require('path');
    var rn = require('random-number');
    var fu = require('express-fileupload');
    var thumb = require('node-thumbnail').thumb;

    var options = {
        min: 0,
        max: 9999,
        integer: true
    };

    var assetExists = false;
    var assetStored = false;


    // Upload asset

    var uploadAsset = function (req, res) {

        var check = function (assetName) {
            return sql.checkAsset(assetName);
        };

        var getOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        };

        var storeDB = function (assetDetails) {
            return sql.storeAsset(assetDetails);
        };

        var storeFS = function (owner) {
            var assetPath = './assets/';
            var imagePath = 'images/';
            var videoPath = 'videos/';

            return new Promise(
                function (resolve, reject) {

                    var d = new Date();

                    var curr_date = d.getDate();
                    var curr_month = ('0' + (d.getMonth() + 1)).slice(-2);
                    var curr_year = d.getFullYear();
                    var date = curr_year + '-' + curr_month + '-' + curr_date;
                    if (!req.files) {
                        reject('No Files Uploaded');
                    } else {

                        let uploadedAsset = req.files.asset;
                        var ext = uploadedAsset.name.split('.').pop();

                        //  thumbnail performance
                        if (ext === 'png' || ext === 'jpg') {
                            var fileDetails = [{
                                filename: uploadedAsset.name,
                                path: assetPath + uploadedAsset.name,
                                owner: owner,
                                date: date,
                                id: rn(options),
                                thumbnailFilename: uploadedAsset.name
                        }];
                        } else if (ext === 'xml' || ext === 'svg') {
                            var fileDetails = [{
                                filename: uploadedAsset.name,
                                path: assetPath + uploadedAsset.name,
                                owner: owner,
                                date: date,
                                id: rn(options),
                                thumbnailFilename: 'xmlDefault.png'
                        }];
                        } else if (ext === 'mov' || ext === 'mp4' || ext === 'avi' || ext === 'wmv') {
                            var fileDetails = [{
                                filename: uploadedAsset.name,
                                path: assetPath + uploadedAsset.name,
                                owner: owner,
                                date: date,
                                id: rn(options),
                                thumbnailFilename: 'videoDefault.png'
                        }];
                        } else {
                            var fileDetails = [{
                                filename: uploadedAsset.name,
                                path: assetPath + uploadedAsset.name,
                                owner: owner,
                                date: date,
                                id: rn(options),
                                thumbnailFilename: 'default.png'
                        }];
                        }

                        uploadedAsset.mv(assetPath + uploadedAsset.name, function (err) {
                            if (err) {
                                return res.status(500).send(err);
                            } else {
                                console.log(fileDetails);
                                resolve(fileDetails);
                            }
                        });
                    }
                });
        };


        // Check to see if asset file name exists in the 'db' if not stores asset

        var verifyAsset = function (results) {

            if (results[0] !== undefined) {
                assetExists = true;
                res.render('asset_upload', {
                    title: 'Assets',
                    nav: nav,
                    assetExists: assetExists,
                    assetStored: assetStored
                });
                assetExists = false;
            } else {
                getOwner(req.cookies.Session).then(storeFS).then(storeDB);
            }
        };


        // Creates thumbnail image for all image files

        var createThumbnail = function () {

            var thumbOptions = {
                source: './assets/' + req.files.asset.name,
                destination: './assets/thumbnails/',
                width: 200,
                suffix: '',
                concurrency: 4
            };

            thumb(thumbOptions, function (files, err, stdout, stderr) {
                if (err) {
                    res.send(err);
                }
            });
        };

        check(req.files.asset.name).then(verifyAsset).then(createThumbnail).then(assetStored = true).then(res.render('asset_upload', {
                title: 'Assets',
                nav: nav,
                assetExists: assetExists,
                assetStored: assetStored
        }));
        assetStored = false;

    };

    // Get Asset upload view

    var getUpload = function (req, res) {

        res.render('asset_upload', {
            title: 'Assets',
            nav: nav,
            assetExists: assetExists,
            assetStored: assetStored
        });
    };


    // Get an asset #unauthorized access

    var getAsset = function (req, res) {

        var asset = function () {
            return sql.getAsset(req.params.id);
        };

        asset().then(function (success) {

            fs.readFile(success[0].path, function (err, data) {
                    if (err) {
                        throw err;
                    } else {
                        var extension = path.extname(success[0].filename);

                        if (extension === '.txt') { // If the file extension is .xml or .svg parse it via libxmljs #XXE
                            res.send(data.toString());

                        } else if (extension === '.xml' || extension === '.svg' || extension === '.docx' || extension === '.pptx') {

                            var parserOptions = {
                                noblanks: true,
                                noent: true,
                                nocdata: true
                            };

                            var doc = libxmljs.parseXmlString(data.toString(), parserOptions);
                            res.contentType('text/xml');
                            res.setHeader('X-XSS-Protection', '0');
                            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
                            res.setHeader('Cache-Control', 'public, max-age=31536000');
                            res.setHeader('X-Frame-Options', 'allowall');
                            res.end(doc.toString([true]), 'xml');

                        } else if (extension === '.png' || extension === '.jpg' || extension === '.gif' || extension === '.tif') {

                            res.contentType('image/jpeg');
                            res.setHeader('X-XSS-Protection', '0');
                            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
                            res.setHeader('Cache-Control', 'public, max-age=31536000');
                            res.setHeader('X-Frame-Options', 'allowall');
                            res.end(data, 'image');

                        } else if (extension === '.pdf') {
                            res.contentType('application/pdf');
                            res.setHeader('X-XSS-Protection', '0');
                            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
                            res.setHeader('Cache-Control', 'public, max-age=31536000');
                            res.setHeader('X-Frame-Options', 'allowall');
                            res.end(data, 'text');

                        } else if (extension === '.html') {
                            res.contentType('text/html');
                            res.setHeader('X-XSS-Protection', '0');
                            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
                            res.setHeader('Cache-Control', 'public, max-age=31536000');
                            res.setHeader('X-Frame-Options', 'allowall');
                            res.end(data, 'text');
                        } else {
                            res.send(data);
                        }
                    }
                }),
                function (err) {
                    console.log(err);
                    res.send('There was an error reading the file');
                }
        });

    };


    // Get all user assets

    var getAssets = function (req, res) {

        var assets = function () {
            return sql.getAssets();
        };

        var filterOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        };

        filterOwner(req.cookies.Session).then(function (success) {

            var sendAssets = function (assets) {

                filterOwner(req.cookies.Session).then(function (result) {

                    if (assets) {
                        res.render('asset_view', {
                            title: 'Assets',
                            nav: nav,
                            assets: assets,
                            owner: result,
                        });
                    } else {
                        res.send('No assets POST to /assets');
                    }
                });
            };

            assets().then(sendAssets);

        }, function (fail) {
            res.send('Error, you are not authenticated');
        });
    };


    // Asset search #reflected XSS

    var searchAssets = function (req, res) {

        var query = req.body.search;
        var assets = function () {
            return sql.searchAssets(query);
        };

        var sendAssets = function (assets) {
            if (assets) {
                if (query) {
                    res.render('asset_view_search', {
                        title: 'Asset Search',
                        assets: assets,
                        query: query
                    });
                }

            } else {
                res.send('No results');
            }
        };

        assets().then(sendAssets);
    };


    // Delete asset via asset ID #unauthorized 

    var delAsset = function (req, res) {

        function verify() {
            return sql.getAsset(req.params.id);
        }

        var deleteAsset = function (results) {

            if (results[0] === undefined) {
                res.send('Asset does not exist.');
            } else {
                sql.deleteAsset(req.params.id);
                res.redirect('/Assets/');
            }
        };
        verify().then(deleteAsset);
    };


    // Get thumbnail for asset view 

    var getThumbnail = function (req, res) {
        var data = fs.readFileSync('./assets/thumbnails/' + req.params.id);
        res.send(data);
    };

    return {
        uploadAsset: uploadAsset,
        getAsset: getAsset,
        getAssets: getAssets,
        delAsset: delAsset,
        getUpload: getUpload,
        getThumbnail: getThumbnail,
        searchAssets: searchAssets
    };
};

module.exports = assetController();
