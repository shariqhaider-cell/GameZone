
// This imports the packages you need
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var session = require('express-session');
var passport = require('passport');

require('dotenv').config();

// This imports the routes you need
var indexRouter = require('./routes/index');
var gamesRouter = require('./routes/games');
var authRouter = require('./routes/auth');

// This loads Google and GitHub authentication
require('./config/passport');

// This creates the Express app
var app = express();

// This connects to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// This sets up EJS as the view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// This sets up the middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'node_modules')));

// This sets up user sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'gamezone-secret',
  resave: false,
  saveUninitialized: false
}));

// This starts Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// This connects the routes to the app
app.use('/', indexRouter);
app.use('/games', gamesRouter);
app.use('/auth', authRouter);

// This handles pages that cannot be found
app.use(function(req, res, next) {
  next(createError(404));
});

// This handles errors
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

// This starts the GameZone website
var PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
  console.log('GameZone is running on port ' + PORT);
});

// This exports the Express app
module.exports = app;