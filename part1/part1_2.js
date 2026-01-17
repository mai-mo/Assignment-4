import express from 'express';
import fs from 'fs';

const app = express()
app.use(express.json());

// Update
app.patch('/user/:id', (req, res)=>{
    const { id } = req.params;
    const {name, age, email } = req.body;
    
    const usersData = fs.readFileSync('./users.json', 'utf-8')
    const users = JSON.parse(usersData)


    const userIndex = users.findIndex(user => user.id == id )

    if(userIndex === -1){
        return res.status(404).json({
            message: 'User Not Found'
        })
 
    }
    if (name) users[userIndex].name = name;
    if (age) users[userIndex].age = age;
    if (email) users[userIndex].email = email;

    fs.writeFileSync('./user.json', JSON.stringify(users, null, 2));

    res.json({
        message: 'User Updated Successfully',
        users
    });

});

app.listen(3000, ()=>{
    console.log("Server Running on port 3000");
})