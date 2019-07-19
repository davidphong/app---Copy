var authController = function (nav) {
    var hash = require('hash.js');
    var sql = require('../sql/sql');
    var rn = require('random-number');

    
    // Random number options
    
    var options = {
        min: 10000000000000,
        max: 90000000000000,
        integer: true
    };

    
    // Captcha options
    
    var captchaOptions = {
        min: 1,
        max: 20,
        integer: true
    };

    var firstValue = rn(captchaOptions);
    var secondValue = rn(captchaOptions);
    var captcha = [firstValue, secondValue];
    var userExists = false;
    var correct = true;

    
    // Get signiup view
    
    var getSignUp = function (req, res) {

        res.render('signUp', {
            title: 'Sign Up',
            nav: nav,
            captcha: captcha,
            userExists: userExists,
            correct: correct
        });
    };


    // Store user PII
    
    var signUp = function (req, res) {

        var creds = req.body;
        var userAnswer = eval(creds.captcha);

        function verify() {
            return sql.checkUser(creds.username);
        }

        function check(results) {
    
            if (results[0] !== undefined) {
                userExists = true;
                res.render('signUp', {
                    title: 'Sign Up',
                    nav: nav,
                    captcha: captcha,
                    userExists: userExists,
                    correct: correct
                });
                
                userExists = false;
                correct = false;
                
            } else {
                var passwordHash = hash.sha1().update(creds.password).digest('hex');
            
                let userDetails = [{
                    username: creds.username,
                    passwordHash: passwordHash,
                    role: 'user'
                }];

                sql.storeUser(userDetails);
                res.redirect('/Auth/login');
            }
        }

        if (userAnswer === firstValue + secondValue) {
            correct = true;
            verify().then(check);
            
        } else {
            
            correct = false;
            res.render('signUp', {
                title: 'Sign Up',
                nav: nav,
                captcha: captcha,
                userExists: userExists,
                correct: correct
            });
        }
    };

    
    // Get login view
    
    var getLogin = function (req, res) {
    
        res.render('login', {
            title: 'Sign In',
            nav: nav,
        });

    };

    
    // Log in  workflow 
    
    var login = function (req, res) {
        
        var creds = req.body;
        var url = req.headers.referer;
        var redirectURL = url.split('=')[1];

        function verify() {
            return sql.checkUser(creds.username);
        }

        function checkCreds(results) {
            
            if (results[0] === undefined) {
                res.send('Username is not associated with an account');
                res.render('login', {
                    msg: 'The supllied username is not associated with an account.'
                }); 
                
            } else {
                
                var passwordHash = hash.sha1().update(creds.password).digest('hex');

                if (results[0].passwordHash !== passwordHash) {
                    res.render('login', {
                        msg: 'Supplied password is not associated with the supplied user account.'
                    }); //implement msgs

                } else {
                    
                    if (req.cookies.Session === undefined) {
                        var sessID = rn(options);

                    } else {
                        var sessID = req.cookies.Session;
                    }

                    var userSessID = [{
                        sessionid: sessID,
                        username: results[0].username
                    }];
                    
                    sql.storeSessID(userSessID);
                    sql.storeSession(results[0].username, req.headers['x-forwarded-for']);

                    if (redirectURL !== undefined) {
                        res.cookie('Session', sessID).redirect(redirectURL);
                    } else {
                        res.cookie('Session', sessID).redirect('/Auth/profile');
                    }
                }
            }
        }
        verify().then(checkCreds);
    };

    
    // Change password #Need to implement
    
    var changePassword = function (req, res) {

        var creds = req.query.password;
        
        var getOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        }

        function getUser(username) {
            return sql.getUser(username);
        }
        
        function modifyPassword(results) {
        
            if (results === undefined) {
                console.log("Error");
            } else {
                var passwordHash = hash.sha1().update(creds).digest('hex');
                console.log(passwordHash);
                let userDetails = {
                    username: results,
                    passwordHash: passwordHash
                };
                sql.changePassword(userDetails);
                res.redirect('/Auth/profile');
            }
        }
        getOwner(req.cookies.Session).then(getUser()).then(modifyPassword);
    };

    
    // Get user profile and session history 
    
    var getProfile = function (req, res) {

        var getOwner = function (sessionID) {
            return sql.getOwner(sessionID);
        };

        var getUserSessions = function (username) {
            return sql.getUserSessions(username);
        };

        var sendProfile = function (userDetails) {

            res.render('profile', {
                title: 'Profile',
                userDetails: userDetails
            });
        };

        getOwner(req.cookies.Session).then(getUserSessions).then(sendProfile);
    };

    return {
        signUp: signUp,
        getSignUp: getSignUp,
        login: login,
        getLogin: getLogin,
        getProfile: getProfile,
        changePassword: changePassword
    };
};

module.exports = authController();
