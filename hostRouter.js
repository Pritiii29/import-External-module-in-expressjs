const express = require('express');
const hostRouter = express.Router();

hostRouter.get('/host/add-home', (req, res, next) => {
  res.send(`<h1>Register your details here: </h1>
    <form action = "/host/add-home" method = "POST">
    <label for = "name"> Name: </label>
    <input type = "text" id = "name" name = "name" required> <br> <br>
    <label for = "email"> Email: </label>
    <input type = "email" id = "email" name = "email" required> <br> <br>
    <label for = "adderess"> Address: </label>
    <input type = "address" id = "address" name = "address" required> <br> <br>
    <input type = "submit" value = "Submit">
    </form>
    `);
});
hostRouter.post('/host/add-home', (req, res, next) => {
  console.log(req.body);
  res.send('form submitted successfully');
})

module.exports = hostRouter;