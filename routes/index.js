// This imports Express 
var express = require('express');
var router = express.Router();

// Home page
router.get('/', function(req, res, next) {
  res.render('index', { title: 'GameZone' });
});

// This exports the routes 
module.exports = router;