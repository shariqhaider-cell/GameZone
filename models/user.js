var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    provider: String,
    providerId: String,
    displayName: String,
    email: String
});

module.exports = mongoose.model('User', userSchema);