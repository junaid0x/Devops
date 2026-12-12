const express = require('express');

const app = express();

app.get("/", (req,res)=>{
    res.json([
        {
        id:1,
        empName:"A"
    },
    {
        id:2,
        empName:"B"
    },
    {
        id:3,
        empName:"C"
    }
])
})

app.listen(4000,()=>{
    console.log("Port: 4000")
})