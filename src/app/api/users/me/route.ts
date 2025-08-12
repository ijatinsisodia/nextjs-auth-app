import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import {connect} from "@/db/db";
import User from "@/models/userModel";

connect()

export async function GET(request: NextRequest) {
    try {
        const userId = await getDataFromToken(request)
        const userData = await User.findOne({_id: userId}).select("-password");
        return NextResponse.json({
            message: "User found",
            data: userData
        })
    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status : 400})
    }
}