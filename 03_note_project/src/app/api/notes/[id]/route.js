import dbConnect from "@/lib/db";
import noteModel from "@/models/Note";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {

     const { id } = await params;
     if(!mongoose.Types.ObjectId.isValid(id)){
        return NextResponse.json(
            {
                message:"Invalid user id !"
            },
            {
                status:400
            }
        )
     }

    try {
        await dbConnect();
        const deleteUser = await noteModel.findByIdAndDelete(id);
        console.log("delete user ..... ", deleteUser);
        if (!deleteUser) {
            return NextResponse.json(
                {
                    success: false,
                    message: "user not found !"
                },
                { status: 500 }
            )
        }

        return NextResponse.json(
            {
                success: true,
                data: deleteUser
            },
            { status: 200 }
        )
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: error.message
            },
            { status: 500 }
        )
    }
}

export async function PUT(request, {params}){

    const {id} = await params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return NextResponse.json(
            {
                message:"Invalid user id !!!"
            },
            {
                status:400
            }
        )
    }

    try {
        
        await dbConnect();
        const body = await request.json();

        console.log("BODY ::::", body);

        const updateUser = await noteModel.findByIdAndUpdate(
            id,
            body,
            { new: true } 
        )

        console.log("UPDATEUSER ::::", updateUser);

        if(!updateUser){
            return NextResponse.json(
                {
                    success:false,
                    message:"User not found"
                },
                {status: 401}
            )
        }

        return NextResponse.json(
            {
                success:true,
                message:updateUser,
                data: updateUser
            },
            {status:200}
        )

    } catch (error) {
        console.log(error);
        return NextResponse.json(
            {
                success:false,
                message:error.message
            },
            {status:500}
        )
    }

}