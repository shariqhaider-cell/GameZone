var mongoose = require('mongoose');

var gameSchema = new mongoose.Schema({
    name: String,
    genre: String,
    platform: String,
    year: Number,
    image: String
});

module.exports = mongoose.model('Game', gameSchema);