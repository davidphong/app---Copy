var commentController = function (nav) {
    var sql = require('../sql/sql');
    var comments = [];

    
    // Get all commments
    
    var getComments = function (req, res) {

        var isAuthenticated = function (sessionID) {
            return sql.getOwner(sessionID);
        };

        isAuthenticated(req.cookies.Session).then(function (success) {
            var loadFromDB = function () {
                return sql.loadComments();
            };

            var sendComments = function (loadFromDB) {
                if (loadFromDB) {
                    comments = [];

                    for (var i = 0; i < loadFromDB.length; i++) {
                        comments.push(loadFromDB[i]);
                    }

                    res.render('comments', {
                        title: 'Comments',
                        nav: nav,
                        comments: comments
                    });
                } else {
                    res.send('No Comments to Load');
                }
            };
            loadFromDB().then(sendComments);
        }, function(err) {
            res.send('Error, you are not authenticated');
        });
    };

    
    // Store comment #XXS y #SQLi
    
    var postComment = function (req, res) {
        
        var storeResults = function (owner) {
            
            // Filter sanitizes input with script tags replaces it with nothing
        
            var sanitized = req.body.commentText.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>|<\s*script\s*>|<img([\w\W]+?)\/?>/gi,'No XSS here ;).');
            return sql.storeComment(sanitized, owner);
        };

        var getOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        };

        getOwner(req.cookies.Session).then(function (result) {
            storeResults(result).then(function (result) {
                res.redirect('/view/Comments');
            }, function (error) {
                console.log(error);
                res.send(error);
            });
        }, function (error) {
            console.log(error);
        });
    };


    return {
        getComments: getComments,
        postComment: postComment
    };

};

module.exports = commentController();
