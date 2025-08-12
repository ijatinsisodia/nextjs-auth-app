import {connect} from "@/db/db"
import User from "@/models/userModel.js"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs";
// import { error } from "console";
import jwt from "jsonwebtoken"

connect() // everytime we need to connect to database

export async function POST(request: NextRequest){
    try {
       const reqBody = await request.json();
        const {email, password} = reqBody;
        console.log(reqBody)

        const user = await User.findOne({email});

        //check if user exists
        if(!user){
            return NextResponse.json({error: "user does not exist"}, {status: 400})
        }

        //check if password is correct
        const validPassword = await bcryptjs.compare(password, user.password)
        
        if(!validPassword){
            return NextResponse.json({error : "Invalid password"}, {status: 400})
        }

        const tokenData = {
            id : user._id,
            username: user.username,
            email : user.email
        } 

        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: "1d" })

        const response = NextResponse.json({
            message : "Login successfully", 
            success : true
        })

        response.cookies.set("token", token, {
            httpOnly: true
        })

        return response;

    } catch (err : any) {
        return NextResponse.json({error: err.message}, {status: 500});
    }
}