const app = require('express')();
const http = require('http').Server(app);

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://blackpearl:12345@blackpearl.b8pguvb.mongodb.net/?retryWrites=true&w=majority&appName=blackpearl');

const user = require('./models/userModel');

async function add() {
   await  user.create({
        name: 'Shreyashi Singh',
        email: 'balleballe@shava.com',
    },
);
}
add();

http.listen(3000 , function(){
   console.log('server is running on port 3000'); 
});