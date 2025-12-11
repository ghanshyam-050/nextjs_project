import dbconnect from "@/src/lib/dbConnect";
import userModel from "@/src/model/User";
import bcrypt from "bcryptjs";

import { sendVerificationEmail } from "@/src/helpers/sendVerificationEmail";
import { success } from "zod";


export async function POST(request: Request) {
    await dbconnect();

    try {

        const { username, email, password } = await request.json();

        const existingUserVerifiedByUsername = await userModel.findOne({
            username,
            isVerified: true
        });

        if (existingUserVerifiedByUsername) {
            return Response.json({
                success: false,
                message: "Username alredy taken"
            }, {
                status: 400
            })
        };

        const existingUserByEmail = await userModel.findOne({ email });

        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        if (existingUserByEmail) {
            if (existingUserByEmail.isVerified) {
                return Response.json(
                    {
                        success: false,
                        message: "User already taken with this email"
                    },
                    { status: 400 }
                )
            } else{
                const hasedPassword = await bcrypt.hash(password, 10);
                existingUserByEmail.password = hasedPassword;
                existingUserByEmail.verifyCode = verifyCode;
                existingUserByEmail.verifyCodeE
b6fa0fc add zod validation
f5e786b add zod velidationxpiry = new Date(Date.now() + 3600000);
                await existingUserByEmail.save();
            }
        } else {
            const hasedPassword = await bcrypt.hash(password, 10);

            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 1);

            const newUser = new userModel({
                username,
                email,
                password: hasedPassword,
                verifyCode,
                verifyCodeExpiry: expiryDate,
                isVerified: true,
                isAcceptingMessage: true,
                messages: []
            })
            await newUser.save()
        }

        //SEnd verification email

        const emailResponse = await sendVerificationEmail(
            email,
            username,
            verifyCode
        )

        if (!emailResponse.success) {
            return Response.json(
                {
                    success: false,
                    message: emailResponse.message
                },
                { status: 500 }
            )
        }

        return Response.json(
            {
                success: true,
                message: "User register succesfully, Please verify your email"
            },
            { status: 201 }
        )

    } catch (error) {
        console.error("Error registering user", error);
        return Response.json(
            {
                success: false,
                message: "error registering user"
            },
            {
                status: 500
            }
        )
    }
}