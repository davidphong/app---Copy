var eulaController = function () {
    var sql = require('../sql/sql');

    var getEula = function (req, res) {
        if (req.cookies.EULA && req.cookies.Description) {
            res.redirect('/Auth/login');
        } else if (req.cookies.EULA) {
            res.redirect('/description')
        } else {
            res.render('eula');
        }
    };

    var postEula = function (req, res) {
        res.cookie('EULA', '1');
        var storeCandidateInfo = function () {

            return sql.storeCandidateInfo(req.body);
        };

        storeCandidateInfo().then(function (result) {
            console.log(result);
            res.redirect('/description');
        }, function (err) {
            console.log(err);
        });
    };

    return {
        getEula: getEula,
        postEula: postEula
    };
};

module.exports = eulaController();
