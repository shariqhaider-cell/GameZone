
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
require('dotenv').config();

var session = require('express-session');
var passport = require('passport');
require('./config/passport');

// Import routes
var indexRouter = require('./routes/index');
var gamesRouter = require('./routes/games');
var authRouter = require('./routes/auth');

// Create Express app
var app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(function() {
        console.log('MongoDB connected');
    })
    .catch(function(err) {
        console.log('MongoDB connection error:', err);
    });

// Set up EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'node_modules')));

// Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'gamezone-secret',
    resave: false,
    saveUninitialized: false
}));

// Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/', indexRouter);
app.use('/auth', authRouter);
app.use('/games', gamesRouter);

// 404 error
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

// Start server
var PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
    console.log('GameZone is running on port ' + PORT);
});

module.exports = app;