import {NextResponse} from "next/server";
import nodemailer from "nodemailer";


export async function POST(request: Request) {
    const body = await request.json();

    const message = {
        to: body.email,
        subject: `${body.name} [${process.env.NEXT_PUBLIC_WEBSITE_NAME} Visitor Message]`,
        html: body.message,
        headers: {
            "X-Entity-Ref-ID": "newmail",
        },
    };

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.NEXT_PUBLIC_EMAIL_ADDRESS,
            pass: process.env.NEXT_PUBLIC_EMAIL_PASSWORD,
        },
        tls: {
            rejectUnauthorized: false,
        },
    });

    try {
        await transporter.sendMail(message);
        return NextResponse.json({response: 'Email Sent Successfully', result: true}, {status: 200});
    } catch(error: unknown) {
        return error instanceof Error ? NextResponse.json({error: error.message}, {status: 500}) : NextResponse.json({error: 'Unknown error occurred'}, {status: 500});
    }
}
