USE db;
CREATE TABLE users ( username VARCHAR(20), passwordHash VARCHAR(100), role VARCHAR(20));
CREATE TABLE comments(comment varchar(200), owner varchar(20), date DATETIME);
CREATE TABLE session (sessionid VARCHAR(60), username VARCHAR(20));
CREATE TABLE assets (id INTEGER,filename VARCHAR(100), path VARCHAR(200), owner VARCHAR(20), date DATETIME, thumbnailFilename VARCHAR(50));
CREATE TABLE sessionHistory (username varchar(20), ip varchar(20), date DATETIME);
CREATE TABLE candidateinfo (name varchar(100), email varchar(150), phone varchar(20)); 
INSERT INTO users (username, passwordHash, role) VALUES ('dbran', '5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8', 'admin');
INSERT INTO users (username, passwordHash, role) VALUES ('ise', '3f8fc3ad22aed76930bef60de845cbb5f7d1edad', 'user');
INSERT INTO assets (filename, path, owner, date, id, thumbnailFilename) VALUES ('alert.png','./assets/alert.png','dbran','1997-08-04 06:14:00','7797','alert.png');
INSERT INTO assets (filename, path, owner, date, id, thumbnailFilename) VALUES ('info.png','./assets/info.png','dbran','1997-08-04 06:14:00','4571','info.png');
INSERT INTO assets (filename, path, owner, date, id, thumbnailFilename) VALUES ('Secret.txt','./assets/Secret.txt','ise','1997-08-04 06:14:00','6817','default.png');

