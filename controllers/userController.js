const users=require('../models/userModel')
const jwt=require('jsonwebtoken')

exports.userRegisterController=async(req,res)=>{
    console.log("inside userRegister Controller");

    const {username,email,password}=req.body

    console.log(username,email,password);

    try {

        const existingUser=await users.findOne({email})
        if(existingUser){
            res.status(406).json("user already exist")

        }
        else{
            const newUser=new users({username,email,password})
            await newUser.save()
            res.status(200).json(newUser)  
        }


        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
    // res.status(200).json("request recieved")
    
}


// login logic (controller)

exports.userLoginController=async(req,res)=>{

    console.log("insed user login controller");

    const {username,password}=req.body

    try{

        const existingUser=await users.findOne({username,password})

        if(existingUser){

            const token=jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)

            res.status(200).json({user:existingUser,token})

        }
        else{
            res.status(404).json("Invalid username or password")
        }
        

    }
    catch(err){
        res.status(401).json(err)
    }

}