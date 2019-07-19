var adminController = function () {

    var sql = require('../sql/sql');
    var hash = require('hash.js');

    var options = {
        min: 10000000000000,
        max: 90000000000000,
        integer: true
    };

    
    // Delete User
    
    var delUser = function (req, res) {

        function verify() {
            return sql.checkUser(req.params.user);
        }

        var deleteUser = function (results) {
            
            if (results[0] === undefined) {
                res.send('User does not exist');
            } else {
                sql.deleteUser(req.params.user);
                res.send('User Deleted');
            }
        };
        verify().then(deleteUser).then(res.redirect('back'));
    };

    
    // Delete Asset
    
    var delAsset = function (req, res) {

        function verify() {
            return sql.getAsset(req.params.id);
        }

        var deleteAsset = function (results) {
        
            if (results[0] === undefined) {
                res.send('Asset does not exist.');
            } else {
                sql.deleteAsset(req.params.id);
                res.send('Asset Deleted');
                res.redirect('/Admin/');
            }
        };
        verify().then(deleteAsset);
    };

    
    // Add admin user
    
    var addUser = function (req, res) {

        var creds = req.body;

        function verify() {
            return sql.checkUser(creds.username);
        }

        function check(results) {
           
            if (results[0] !== undefined) {
                res.send('user exists');
            } else {
                var passwordHash = hash.sha1().update(creds.password).digest('hex');

                let userDetails = [{
                    username: creds.username,
                    passwordHash: passwordHash,
                    role: 'admin'
                }];

                sql.storeUser(userDetails);
                res.send('User Added');
            }
        }
        verify().then(check).then(res.redirect('back'));
    };

    // Get admin console page with all assets + users #unauthorized access
    
    var getAdmin = function (req, res) {

        var assets = function () {
            return sql.getAssets();
        };

        var users = function () {
            return sql.getUsers();
        };

        Promise.all([assets(), users()]).then(values => {
            
            if ('Session' in req.cookies) {
                res.render('admin_console', {
                    title: 'Admin Console',
                    values: values,
                    sessID: true
                });
                
            } else {
                res.render('admin_console', {
                    title: 'Admin Console',
                    values: values,
                    sessID: false
                });
            }
        });
    };


    // Admin login #sql injection
    
    var postLogin = function (req, res) {

        var creds = req.body;

        function verify() {
            return sql.checkUserAdmin(creds.username);
        }

        function checkCreds(results) {
            console.log(results[0]);
            if (results[0] === undefined) {
                res.send('Username is not associated with an account.');
            } else {
                var passwordHash = hash.sha1().update(creds.password).digest('hex');

                console.log(results[0]);
                if (results[0].passwordHash !== passwordHash) {
                    res.send('Incorrect password');
                } else if (results[0].role !== 'admin') {
                    res.send('User is not an admin.');
                } else {

                    var buf = Buffer.from(results[0].username, 'ascii');
                    var sessID = buf.toString('hex');
                    console.log(sessID);
                    var userSessID = [{
                        sessionid: sessID,
                        username: results[0].username
                    }];
                    sql.storeSessID(userSessID);
                    res.cookie('Session_Admin', sessID).redirect('/Admin/console');
                }
            }
        }
        verify().then(function (result) {
            checkCreds(result);
        }, function (err) {
            console.log(err);
            res.send(err);
        });
    };
    
    
    //Get Admin page

    var getLogin = function (req, res) {
        res.render('admin_login', {
            title: 'Sign In'
        });
    };

    return {
        delUser: delUser,
        delAsset: delAsset,
        getAdmin: getAdmin,
        addUser: addUser,
        postAdmin: postLogin,
        getLogin: getLogin
    };
};

module.exports = adminController();
