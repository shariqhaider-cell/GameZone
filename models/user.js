var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    googleId: String,
    githubId: String,
    displayName: String,
    email: String
});

module.exports = mongoose.model('User', userSchema);