import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "./db";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider(
            {
                name: "Credentials",
                credentials: {
                    email: { label: "Email", type: "text" },
                    password: { label: "Password", type: "password" }
                },
                async authorize(credentials) {
                    if(!credentials?.email || !credentials?.password){
                        throw new Error("Missing Email and Password");
                    }

                    try {
                        await connectDB();

                        const user = await User.findOne({email:credentials.email});
                        if(!user){
                            throw new Error("No user found ... ");
                        }

                        const isValidPassword = await bcrypt.compare(credentials.password, user.password);
                        if(!isValidPassword){
                            throw new Error("Invalid Password");
                        }

                        return {
                            id:user._id.toString(),
                            email:user.email
                        }

                    } catch (error) {
                        throw error
                    }

                }
            }
        )
    ]
}