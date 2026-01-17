import express from "express";
import fs from "fs";

const app = express();
app.use(express.json());

app.delete('/user/:id?', (req, res) => {
    const id = req.params.id || req.body.id;

    if (!id) {
        return res.status(400).json({
            message: "User id is required"
        });
    }

    const usersData = fs.readFileSync('./users.json', 'utf-8');
    const users = JSON.parse(usersData);

    const userIndex = users.findIndex(user => user.id == id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    users.splice(userIndex, 1);

    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));

    return res.status(200).json({
        message: "User deleted successfully"
    });
});
