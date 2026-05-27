export const runtime = 'nodejs';

import connectDB from "@/lib/mongodb";
import Contact from "../../models/contact";
import { NextResponse } from "next/server";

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