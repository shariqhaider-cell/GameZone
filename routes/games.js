
 // This imports Express and the Game model
var express = require('express');
var router = express.Router();
var Game = require('../models/game');

// This checks if the user is logged in
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect('/');
}

// This displays all games (public access)
router.get('/', async function(req, res, next) {
  try {
    var games = await Game.find();
    res.render('games', {
      title: 'GameZone',
      games: games,
      user: req.user || null
    });
  } catch (err) {
    next(err);
  }
});

// This adds a new game (login required)
router.post('/add', isLoggedIn, async function(req, res, next) {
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

// This displays the edit page (login required)
router.get('/edit/:id', isLoggedIn, async function(req, res, next) {
  try {
    var game = await Game.findById(req.params.id);
    res.render('edit', {
      title: 'Edit Game',
      game: game
    });
  } catch (err) {
    next(err);
  }
});

// This updates a game (login required)
router.post('/edit/:id', isLoggedIn, async function(req, res, next) {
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

// This deletes a game (login required)
router.post('/delete/:id', isLoggedIn, async function(req, res, next) {
  try {
    await Game.findByIdAndDelete(req.params.id);
    res.redirect('/games');
  } catch (err) {
    next(err);
  }
});

// This exports the routes
module.exports = router;