"use server";

import connectDB from "@/lib/db";
import { Contact } from "@/models/Contect";
import { revalidateTag, unstable_cache } from "next/cache";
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
            success: true,
            message: "Message sent successfully",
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
    try {
        await connectDB();

        const contacts = await Contact.find({}).sort({ createdAt: -1 }).lean()

        return contacts.map((contact) => ({
            ...contact,
            _id: contact._id.toString(),
            createdAt: contact.createdAt,
            updatedAt: contact.updatedAt
        }))
    } catch (error) {
        console.log("Error fetching contacts : ", error);
        return []
    }
}


export async function updateContact(contactId, status) {
    try {
        await connectDB()

        await Contact.findByIdAndUpdate(contactId, {status});
        revalidateTag("ContactStats");

        return {success:true}

    } catch (error) {
        console.log("Error Update contact status :", error);
        return {success: false, error: "Faild to update contact"}
    }
}


export async function getContactStats() {
    const getCachedStats = unstable_cache(
        async () => {
            await connectDB();

            const total = await Contact.countDocuments();
            const newCount = await Contact.countDocuments({status: "new"})
            const readCount = await Contact.countDocuments({status: "read"})
            const repliedCount = await Contact.countDocuments({status : "replied"})

            return {total, newCount, readCount, repliedCount}
        },
        ["ContactStats"],
        {tags:["ContactStats"]}
    )

    return getCachedStats()
}