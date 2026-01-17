import express from 'express';
import fs from 'fs';

const app = express();
app.use(express.json());

app.get('/user/filter', (req, res)=>{
    const {age} = req.query;
    const ageNum = Number(age)

    const usersData = fs.readFileSync('./users.json', 'utf-8');
    const users = JSON.parse(usersData);

    const usersFiltered = users.filter(user => user.age >= ageNum);

    res.status(200).json({
        users: usersFiltered
})

})
app.listen(3000, ()=>{
    console.log('server running on port 3000')
})
