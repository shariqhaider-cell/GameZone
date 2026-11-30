var passport = require('passport');
var User = require('../models/user');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
var GitHubStrategy = require('passport-github2').Strategy;

require('dotenv').config();

// Save the user's ID in the session
passport.serializeUser(function(user, done) {
    done(null, user.id);
});

// Find the user using the saved ID
passport.deserializeUser(async function(id, done) {
    try {
        var user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: 'http://localhost:3000/auth/google/callback'
}, function(accessToken, refreshToken, profile, done) {

    User.findOne({
        provider: 'google',
        providerId: profile.id
    })
    .then(function(user) {
        if (user) {
            return done(null, user);
        }

        User.create({
            provider: 'google',
            providerId: profile.id,
            displayName: profile.displayName,
            email: profile.emails && profile.emails[0]
                ? profile.emails[0].value
                : ''
        })
        .then(function(newUser) {
            done(null, newUser);
        })
        .catch(function(err) {
            done(err);
        });
    })
    .catch(function(err) {
        done(err);
    });
}));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: 'http://localhost:3000/auth/github/callback'
}, function(accessToken, refreshToken, profile, done) {

    User.findOne({
        provider: 'github',
        providerId: profile.id
    })
    .then(function(user) {
        if (user) {
            return done(null, user);
        }

        User.create({
            provider: 'github',
            providerId: profile.id,
            displayName: profile.displayName || profile.username,
            email: profile.emails && profile.emails[0]
                ? profile.emails[0].value
                : ''
        })
        .then(function(newUser) {
            done(null, newUser);
        })
        .catch(function(err) {
            done(err);
        });
    })
    .catch(function(err) {
        done(err);
    });
}));