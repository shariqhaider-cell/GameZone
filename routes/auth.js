var express = require('express');
var router = express.Router();
var passport = require('passport');

// Google login
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

// Google callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/'
    }),
    function(req, res) {
        res.redirect('/games');
    }
);

// GitHub login
router.get('/github',
    passport.authenticate('github', {
        scope: ['user:email']
    })
);

// GitHub callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/'
    }),
    function(req, res) {
        res.redirect('/games');
    }
);

// Logout
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }
        res.redirect('/');
    });
});

module.exports = router;