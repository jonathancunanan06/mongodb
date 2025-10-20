const express = require('express')
const router = express.Router()
const user = require('../models/userRegister')

router.post("/register",(req,res)=>{
    const { username, email, password } = req.body
    const newUser= new user ({username, email, password})

    newUser.save()
    .then(()=>res.send('user save succefully'))
})
