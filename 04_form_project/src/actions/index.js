"use server";

import connectDB from "@/lib/db";
import { Contact } from "@/models/Contect";
import { success } from "zod";

export async function createContact(formData) {

    try {

        await connectDB();

        const name = formData.get("name");
        const email = formData.get("email");
        const subject = formData.get("subject");
        const message = formData.get("message");

        if (!name || !email || !subject || !message) {
            return {
                success: false,
                error: "All fieldsare require!"
            }
        }

        const contact = await Contact.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim(),
        })

        return {
            success:true,
            message:"Message sent successfully",
            contactId: contact._id.toString(),
        };

    } catch (error) {
        console.log("Error createing contect :", error);
        return {
            success: false,
            error: "Something went wrong. Please try again."
        }
    }

}

export async function getContact() {
    await connectDB();

    const contacts = await Contact.find({}).sort({crea})

}