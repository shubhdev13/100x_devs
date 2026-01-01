"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
let user = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jean Doe" }
];
app.get('/user', (req, res) => {
    const { name } = req.query;
    app.get('/user', (req, res) => {
        const { name } = req.query;
        if (typeof name === "string") {
            const filteredUsers = user.filter(user => user.name.toLowerCase().includes(name.toLowerCase()));
            res.json(filteredUsers);
        }
        else {
            res.json(user);
        }
    });
});
app.listen(port, () => {
    console.log(`the server is running on http://localhost: ${port}`);
});
