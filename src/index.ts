import express from 'express';
import {swaggerUiExpress} from 'swagger-ui-express';
const app = express();
const port = 3000;
app.use (express.json());
let user = [
    {id: 1, name: "John Doe"},
    {id: 2, name : "Jean Doe"}
];
app.get('/user', (req, res) => {
    const { name } = req.query  ;

   app.get('/user', (req, res) => {
    const { name } = req.query;

    if (typeof name === "string") {
        const filteredUsers = user.filter(user =>
            user.name.toLowerCase().includes(name.toLowerCase())
        );
        res.json(filteredUsers);
    } else {
        res.json(user);
    }
});

});


app.listen (port, ()=> {
    console.log (`the server is running on http://localhost: ${port}`);
})