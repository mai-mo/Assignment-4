import express from 'express';
import fs from 'fs';

const app = express()
app.use(express.json())

app.get('/user', (req, res)=>{
    const userData = fs.readFileSync('./users.json', 'utf-8');
    const users = JSON.parse(userData)

    if(users.length == 0){
        return res.status(204).json({
            message: "Not Found"
    })}
    res.status(200).json({
        users
    })


})

app.listen(3000, ()=>{
    console.log('Server running on port 3000');
})