import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user/:name',(req, res)=>{
    const {name} = req.params;

    const usersData = fs.readFileSync('./users.json', 'utf-8');
    const users = JSON.parse(usersData);

    const userIndex = users.findIndex(user => user.name == name)
    
    if(userIndex == -1){
        return res.status(404).json({
            message: 'User Not Found',

        })
    }
    res.status(200).json(
        {
            user: users[userIndex]
        }
    )

})

app.listen(3000, ()=>{
    console.log('Server running on port 3000')
})
