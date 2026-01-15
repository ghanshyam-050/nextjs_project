import { connectDB } from "@/lib/db";
import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {

    try {
        const { email, password } = await request.json();
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and Password are required!!!" },
                { status: 400 }
            )
        }

        await connectDB()

        const extingUser = await User.findOne({ email });

        if (extingUser) {
            return NextResponse.json(
                { error: "User alrady register..." },
                { status: 400 }
            )
        }

        await User.create({
            email,
            password
        })

        return NextResponse.json(
            {message:"User register suucess fully...."},
            {status:201}
        )

    } catch (error) {
        return NextResponse.json(
            {error : "Faild to register user .... !"},
            {status:500}
        )
    }

}