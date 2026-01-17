import express from 'express';
import fs from 'fs';

const app = express()

app.use(express.json());

// ADD
app.post('/user', (req, res) => {
    const newUser = req.body;
    const { email } = newUser;

    const usersData = fs.readFileSync('./users.json', 'utf-8');
    const users = JSON.parse(usersData);

    const emailExists = users.some(user => user.email === email)

    if(emailExists){
        return res.status(409).json({
            message: 'User Already Exists',
            users
        });
    }

    users.push(newUser);

    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));

    res.json({
        message: 'User added successfully',
        users
    });

})

app.listen(3000, () => {
    console.log('server running on port 3000')
})

