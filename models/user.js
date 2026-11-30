// This imports Mongoose
var mongoose = require('mongoose');

// This creates the Game schema
var userSchema = new mongoose.Schema({
    provider: String,
    providerId: String,
    displayName: String,
    email: String
});

// This creates and exports the Game model 
module.exports = mongoose.model('User', userSchema);