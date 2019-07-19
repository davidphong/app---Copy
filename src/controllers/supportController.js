var supportController = function (nav) {
    
    // WebSockets YAAAA!!!!!
    
    var sql = require('../sql/sql');
    
    var loadSupport = function (req, res) {
        var getOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        };
        
        getOwner(req.cookies.Session).then(function(result) {
            var user = result;
            res.render('support', {
                user: user
            });
        }, function (err) {
            res.send('Error, you are not authenticated');
        });
     
    };

    return {
        loadSupport: loadSupport
    };
};

module.exports = supportController();
