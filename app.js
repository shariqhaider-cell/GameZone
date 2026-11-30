
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var session = require('express-session');
var passport = require('passport');

require('dotenv').config();

var indexRouter = require('./routes/index');
var gamesRouter = require('./routes/games');
var authRouter = require('./routes/auth');

require('./config/passport');

var app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(function() {
    console.log('MongoDB connected');
  })
  .catch(function(err) {
    console.log('MongoDB connection error:', err);
  });

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'node_modules')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'gamezone-secret',
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/', indexRouter);

app.get('/test', function(req, res) {
    res.send('GameZone test is working!');
});

app.use('/games', gamesRouter);
app.use('/auth', authRouter);

app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

var PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
  console.log('GameZone is running on port ' + PORT);
});

module.exports = app;