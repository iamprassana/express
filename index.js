const express = require('express');
const jwt = require('jsonwebtoken');
const envy = require('envy');
const myvar = envy();
const JWT_SCERET = myvar.JWT_SCERET;


const app = express();
app.use(express.json());

const users = [];

app.post("/signup", (req, res) => {
    const userName = req.body.userName;
    const passWord = req.body.passWord;

    const newuser = { userName: userName, passWord: passWord };
    users.push(newuser);

    res.status(200).send("Success");
});


app.post("/signin", (req, res) => {
    const userName = req.body.userName;
    const passWord = req.body.passWord;
    const user = users.find(user => user.userName == userName && user.passWord == passWord);

    if (user) {
        const token = jwt.sign({
            userName: user.userName
        }, JWT_SCERET);
        user.token = token;
        return res.status(200).send({
            token: token
        });
    } else {
        return res.status(404).send("Failed to login");
    }
});


app.get("/me", (req, res) => {
    const token = req.headers.authorization;

    const decoded = jwt.verify(token, JWT_SCERET);
    const userName = decoded.userName;
    const user = users.find(user => user.userName == userName);
    if (user) {
        return res.status(200).send({
            userName: user.userName
        });
    } else {
        return res.status(404).send("User not found or invalid...");
    }
})

app.listen(3000);

