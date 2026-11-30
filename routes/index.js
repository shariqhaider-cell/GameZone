var express = require('express');
var router = express.Router();

// Home page
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'GameZone',
    user: req.user || null,
    isAuthenticated: req.isAuthenticated
      ? req.isAuthenticated()
      : false
  });
});

// This exports the routes
module.exports = router;