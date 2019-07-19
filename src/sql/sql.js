var sql = function () {


    var mysql = require('mysql');

    // Pool connection to database
    var pool = mysql.createPool({
        connectionLimit: 10,
        //        host: '172.16.248.155',
        //        user: 'dev',
        //        password: 'Niecenags221!',
        host: 'db',
        port: '3306',
        user: 'ise',
        password: 'Smashtroll225@',
        database: 'db'
        });



    /* 
        Insert user account sql queries here
    */

    // Returns user details if username is stored within 'db'

    var checkUser = function (username) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        throw err;
                    }

                    connection.query('SELECT * FROM users WHERE username = ?', username, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };


    // Stores new user account info within 'db'

    var storeUser = function ([userDetails]) {
        pool.getConnection(function (err, connection) {
            if (err) {
                console.log(err);
            }
            connection.query('INSERT INTO users SET ?', userDetails, function (error, results, fields) {
                if (error) {
                    console.log(error);
                } else {
                    connection.release();
                    return 'success';
                }
            });
        });
    };


    // Stores session ID with username within db

    var storeSessID = function ([userSessID]) {

        pool.getConnection(function (err, connection) {
            if (err) {
                console.log(err);
            }
            connection.query('INSERT INTO session SET ?', userSessID, function (error, results, fields) {
                if (error) {
                    console.log(error);
                } else {
                    connection.release();
                    return 'success';
                }
            });
        });
    };


    // Uses session ID to retrieve username

    var getOwner = function (sessionID) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT username FROM session WHERE sessionID = ?', sessionID, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results[0].username);
                        }
                        connection.release();
                    });
                });
            });
    };




    /*
        Insert asset sql queries here
    */

    // Retrieves all asset info from 'db'

    var getAssets = function () {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM assets', function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Retrieve single asset data from 'db'

    var getAsset = function (id) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM assets WHERE id = ?', id, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Delete asset from 'db'

    var deleteAsset = function (id) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('DELETE FROM assets WHERE id =?', id, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Checks if filename is present within 'db'

    var checkAsset = function (filename) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM assets WHERE filename = ?', filename, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Stores asset data within 'db' ... SQLi filename, username

    var storeAsset = function ([assetDetails]) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }
                    var date = new Date().toISOString().slice(0, 19).replace('T', ' ');
                    connection.query('INSERT INTO assets (filename, path, owner, date, id, thumbnailFilename) VALUES ("' + assetDetails.filename + '", "' + assetDetails.path + '", "' + assetDetails.owner + '", "' + date + '" , "' + assetDetails.id + '", "' + assetDetails.thumbnailFilename + '")', function (error, results, fields) {
                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };


    // Retrieve assets per user search ... SQLi query

    var searchAssets = function (query) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }
                    connection.query('SELECT * FROM assets WHERE filename like "%' + query + '%"',
                        function (error, results, fields) {

                            if (error) {
                                console.log(error);
                                reject(error);
                            } else {
                                resolve(results);
                            }
                            connection.release();
                        }
                    );
                });
            });
    };




    /* 
        Insert admin queries here
    */

    // Admin check user ... SQLi username

    var checkUserAdmin = function (username) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        throw err;
                    }

                    connection.query('SELECT * FROM users WHERE username = "' + username + '"', function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };


    // Delete user account via Admin Portal 

    var deleteUser = function (username) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('DELETE FROM users WHERE username =?', username, function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            console.log(results)
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };


    //Create admin users via Admin Portal 

    var addAdmin = function ([userDetails]) {
        pool.getConnection(function (err, connection) {
            if (err) {
                console.log(err);
            }
            connection.query('INSERT INTO users SET ?', userDetails, function (error, results, fields) {
                if (error) {
                    console.log(error);
                } else {
                    connection.release();
                    return 'success';
                }
            });

        });
    };


    // Get all usernames and role for Admin Portal 

    var getUsers = function () {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM users', function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Get user Username ... SQLi username

    var getUser = function (username) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM users WHERE username = "' + username + '"', function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            console.log(results)
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };


    // User password change ... SQli password hash, username

    var changePassword = function (userDetails) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('UPDATE users SET passwordHash = "' + userDetails.passwordHash + '" WHERE username = "' + userDetails.username + '"', function (error, results, fields) {

                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            console.log(results);
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    };




    /*
        Insert comment queries here 
    */


    // Load Comments from DB table comments

    var loadComments = function () {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }

                    connection.query('SELECT * FROM comments', function (error, results, fields) {
                        if (error) {
                            console.log(error);
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();

                    });
                });
            });
    };


    // Store comment from form to DB  ... SQLi comment, username 

    var storeComment = function (commentText, owner) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }
                    console.log(commentText);
                    var date = new Date().toISOString().slice(0, 19).replace('T', ' ');
                    connection.query('INSERT INTO comments(comment, owner, date) VALUES("' + commentText + '","' + owner + '","' + date + '")', function (error, results, fields) {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });
    }


    /*
        Insert session tracking queries here
    */

    // Store sessions history ... SQLi owner, IP,  

    var storeSession = function (owner, ip) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    console.log(owner + ip);
                    if (err) {
                        console.log(err);
                    }
                    var date = new Date().toISOString().slice(0, 19).replace('T', ' ');
                    connection.query('INSERT INTO sessionHistory (username, ip , date) VALUES("' + owner + '","' + ip + '","' + date + '")', function (error, results, fields) {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(results);
                        }
                        connection.release();
                    });
                });
            });

    }


    // Get session history and user details ... SQLi owner

    var getUserSessions = function (owner) {
        return new Promise(
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }
                    connection.query('SELECT * FROM users WHERE username = "' + owner + '" UNION SELECT * FROM sessionHistory WHERE username like "%' + owner + '%"',
                        function (error, results, fields) {
                            if (error) {
                                reject(error);
                            } else {
                                resolve(results);
                            }
                            connection.release();
                        }
                    );
                });
            });
    };
    
    // Store candidate information upon agreeing to EULA
    
    var storeCandidateInfo = function (data) {
        return new Promise (
            function (resolve, reject) {
                pool.getConnection(function (err, connection) {
                    if (err) {
                        console.log(err);
                    }
                    connection.query('INSERT INTO candidateinfo SET ?', data, function (err, res, fields) {
                        if (err) {
                            console.log(err);
                        }
                        else {
                            connection.release();
                            resolve('success');
                        }
                    });
                });
            }
        );    
    };

    return {
        checkUser: checkUser,
        storeUser: storeUser,
        storeSessID: storeSessID,
        getOwner: getOwner,
        getAssets: getAssets,
        getAsset: getAsset,
        deleteAsset: deleteAsset,
        checkAsset: checkAsset,
        storeAsset: storeAsset,
        searchAssets: searchAssets,
        checkUserAdmin: checkUserAdmin,
        deleteUser: deleteUser,
        addAdmin: addAdmin,
        getUsers: getUsers,
        getUser: getUser,
        changePassword: changePassword,
        loadComments: loadComments,
        storeComment: storeComment,
        getUserSessions: getUserSessions,
        storeSession: storeSession,
        storeCandidateInfo: storeCandidateInfo
    }
}

module.exports = sql();
