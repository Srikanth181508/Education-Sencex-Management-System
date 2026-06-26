const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/education_system')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const User = mongoose.model('User', {
    email: String,
    password: String
});

const Dataset = mongoose.model('Dataset', {
    data: Object
});

module.exports = { User, Dataset };