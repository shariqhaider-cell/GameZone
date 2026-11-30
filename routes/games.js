// This imports Express and the Game model 
var express = require('express');
var router = express.Router();
var Game = require('../models/game');

// This will display the list of games on the /games page
router.get('/', async function(req, res, next) {
  try {
    var games = await Game.find();
    res.render('games', { title: 'GameZone', games: games });
  } catch (err) {
    next(err);
  }
});

// This will add a new game 
router.post('/add', async function(req, res, next) {
  try {
    var newGame = new Game({
      name: req.body.name,
      genre: req.body.genre,
      platform: req.body.platform,
      year: req.body.year,
      image: req.body.image
    });
    await newGame.save();
    res.redirect('/games');
  } catch (err) {
    next(err);
  }
});

// This will display the edit game page
router.get('/edit/:id', async function(req, res, next) {
  try {
    var game = await Game.findById(req.params.id);
    res.render('edit', { title: 'Edit Game', game: game });
  } catch (err) {
    next(err);
  }
});

// This will update the game
router.post('/edit/:id', async function(req, res, next) {
  try {
    await Game.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      genre: req.body.genre,
      platform: req.body.platform,
      year: req.body.year,
      image: req.body.image
    });
    res.redirect('/games');
  } catch (err) {
    next(err);
  }

});

// This will delete the game
router.post('/delete/:id', async function(req, res, next) {
  try {
    await Game.findByIdAndDelete(req.params.id);
    res.redirect('/games');
  } catch (err) {
    next(err);
  }

});

// This lets app.js use the games routes
module.exports = router;