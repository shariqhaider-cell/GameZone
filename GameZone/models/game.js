// This imports Mongoose
var mongoose = require('mongoose');

// This creates the Game schema
var gameSchema = new mongoose.Schema({
    name: String,
    genre: String,
    platform: String,
    year: Number,
    image: String
});

// This creates and exports the Game model 
module.exports = mongoose.model('Game', gameSchema);