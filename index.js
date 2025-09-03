require('dotenv').config()
const cors=require('cors')
const express=require('express')
const router=require('./routes/router')
require('./db/dbConnection')

const ctServer=express()
ctServer.use(cors())

ctServer.use(express.json())
ctServer.use(router)
ctServer.use('/uploads',express.static('./uploads'))

const PORT=3000 || process.env.PORT

ctServer.listen(PORT,()=>{
    console.log(`Chelari Tradings server running at port ${PORT}`); 
    
})
