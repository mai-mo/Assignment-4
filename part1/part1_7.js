import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user/:id', (req, res)=>{
    const id = req.params.id;

    const usersData = fs.readFileSync('users.json', 'utf-8');
    const users = JSON.parse(usersData);

    const requiredUser = users.find(user => user.id == id)
    
    if(!requiredUser){
        return res.status(404).json({
            message: 'User Not Found'
        })
}
    res.status(200).json({
        requiredUser
    })
})

app.listen(3000, ()=>{
    console.log("server running on port 3000")
})