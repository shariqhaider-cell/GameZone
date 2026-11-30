
// This imports Express and the Game model
var express = require('express');
var router = express.Router();
var Game = require('../models/game');

// Check if the user is logged in
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/');
}

// Display the list of games (everyone can view)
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

// Add a new game (login required)
router.post('/add', isAuthenticated, async function(req, res, next) {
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

// Display edit page (login required)
router.get('/edit/:id', isAuthenticated, async function(req, res, next) {
    try {
        var game = await Game.findById(req.params.id);

        if (!game) {
            return res.redirect('/games');
        }

        res.render('edit', {
            title: 'Edit Game',
            game: game,
            user: req.user
        });
    } catch (err) {
        next(err);
    }
});

// Update a game (login required)
router.post('/edit/:id', isAuthenticated, async function(req, res, next) {
    try {
        var game = await Game.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            genre: req.body.genre,
            platform: req.body.platform,
            year: req.body.year,
            image: req.body.image
        });

        if (!game) {
            return res.redirect('/games');
        }

        res.redirect('/games');
    } catch (err) {
        next(err);
    }
});

// Delete a game (login required)
router.post('/delete/:id', isAuthenticated, async function(req, res, next) {
    try {
        var game = await Game.findByIdAndDelete(req.params.id);

        if (!game) {
            return res.redirect('/games');
        }

        res.redirect('/games');
    } catch (err) {
        next(err);
    }
});

// Make routes available to app.js
module.exports = router;