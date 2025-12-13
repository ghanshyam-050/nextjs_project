import dbConnect from "@/lib/db";
import noteModel from "@/models/Note";
import { NextResponse } from "next/server";


export async function GET() {
    try {
        await dbConnect();
        console.log("hello ooooo oooo");
        const notes = await noteModel.find();
        console.log("hello ooooo oooo");
        return NextResponse.json(
            {
                success: true,
                data: notes
            },
            { status: 200 }
        )

    } catch (error) {
        console.error("Note get error", error.message);
        return NextResponse.json(
            {
                success: false,
                message: error.message
            },
            { status: 500 }
        )
    }
}


export async function POST(request) {
    try {
        await dbConnect();

        const body = await request.json();
        const note = await noteModel.create(body);

        return NextResponse.json(
            {
                success: true,
                data: note
            },
            { status: 200 }
        )

    } catch (error) {
        console.error("Note created post error", error.message);
        return NextResponse.json(
            {
                success: false,
                message: error.message
            },
            { status: 500 }
        )
    }
}