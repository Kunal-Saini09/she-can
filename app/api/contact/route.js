export const runtime = 'nodejs';

import connectDB from "@/lib/mongodb";
import Contact from "../../models/contact";
import { NextResponse } from "next/server";
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY ?? '');


export async function POST(req) {
    try {
        const body = await req.json();

        const { name, email, message } = body;

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }

        await connectDB();

        await Contact.create({
            name,
            email,
            message,
        });

        // Send email notification
        await resend.emails.send({
            from: "Kunal <onboarding@resend.dev>",
            to: 'sainikunal621@gmail.com',
            subject: "New Contact Form Submission",
            html: `<p>You have a new contact form submission from ${name}.</p><p>Email: ${email}</p><p>Message: ${message}</p>`,
        });

        return NextResponse.json({
            success: true,
            message: "Form submitted successfully",
        });

    } catch (error) {
        console.error("Contact API error:", error);
        return NextResponse.json(
            { success: false, message: "Server Error" },
            { status: 500 }
        );
    }
}