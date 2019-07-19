var express = require('express');
var bodyParser = require('body-parser');
var cookieParser = require('cookie-parser');
var fu = require('express-fileupload');
var app = express();
var cors = require('cors');
const csp = require('content-security-policy');
var path = require('path');

var port = process.env.PORT || 3000;

// Navigation bar

var nav = [{
    Link: '/Assets',
    Text: 'Assets'
    }, {
    Link: '/Assets',
    Text: 'Upload'
    }, {
    Link: '/Comments',
    Text: 'Comments'
    }, {
    Link: '/chat',
    Text: 'Support'
    }, {
    Link: '/eula',
    Text: 'Condition'
    }];

// CSP Options

const cspPolicy = {
    'img-src': '*',
    'connect-src': '*',
    'media-src': 'http:',
    'frame-src': 'self',
    'child-src': '*'
};

const localCSP = csp.getCSP(cspPolicy);

// Middleware


// Public files # Path traversal?
app.use(express.static('public'));
app.use(express.static('src/views'));
app.use(express.static('assets'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(cookieParser());
app.use(fu());

app.use(localCSP);

var headerOptions = {
    maxAge: '10000',
    etag: false,
};


// Views

app.set('views', './src/views');
app.set('view engine', 'ejs');


// Routers declarations

var adminRouter = require('./src/routes/adminRoutes')(nav);
var assetRouter = require('./src/routes/assetRoutes')(nav);
var authRouter = require('./src/routes/authRoutes')(nav);
var commentRouter = require('./src/routes/commentRoute')(nav);
var supportRouter = require('./src/routes/supportRoute')(nav);
var eulaRouter = require('./src/routes/eulaRoute')(nav);

// CORS Options

var corsOptions = {
    origin: '*',
    methods: ['GET', ' POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200
};


app.use('/Assets/', cors(corsOptions), assetRouter);
app.use('/Admin', adminRouter);


// Headers

app.use('/*', function (req, res, next) {
    res.setHeader('X-XSS-Protection', '0');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    res.setHeader('X-Frame-Options', 'allowall');
    next();
});


// Routers

app.use('/Auth', authRouter);
app.use('/view', commentRouter);
app.use('/support', supportRouter);
app.use('/conditions', eulaRouter);


app.get('/', function (req, res) {
    if (!(req.cookies.EULA)) {
        res.redirect('/conditions/eula');
    } else if (req.cookies.EULA && req.cookies.Description) {
        res.redirect('/Auth/login');
    }
});

app.get('/logout', function (req, res) {
    res.clearCookie('Session_Admin');
    res.clearCookie('Session');
    res.redirect('/Auth/login');
});

app.get('/description', function (req, res) {
    res.cookie('Description', '1');
    res.render('description');
});

// Admin console disclosure

app.get('/robots.txt', function (req, res) {
    res.type('text/plain');
    res.send('User-agent: *\nDisallow: /Admin/');

});

var server = app.listen(port, function (err) {
    console.log('running server on port ' + port);
});



// WebSockets

var io = require('socket.io')(server);

var numOfUsers = 0;

io.on('connection', function (socket) {
    // Say when user connects to chat room
    console.log('A user connected');
    ++numOfUsers;
    // Say when user disconnects from chat room
    socket.on('disconnect', function () {
        console.log('A user disconnected');
        --numOfUsers;
    });

    // Emit message to everyone in chat room
    socket.on('chat message', function (data) {
        console.log(data);
        io.emit('chat message', {
            username: data.username,
            message: data.message
        });
    });

    socket.broadcast.emit('user joined', {
        numOfUsers: numOfUsers
    });

});
