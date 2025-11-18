import nodemailer from "nodemailer"
export async function POST(request) {
    try{
        const { name, email, message } = await request.json(); 

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER,
            subject: `New message from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; color: #333;">
                    <p>Dear Ivan Pogi😉,</p>
                    <p>You have received a new message from your portfolio contact form.</p>
                    <hr />
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong></p>
                    <p style="margin-left: 20px;">${message}</p>
                    <hr />
                    <p style="font-size: 12px; color: #777;">This message was sent via your portfolio website.</p>
                </div>
            `,
        };

        const mailOptions2 = {
            from:`"Arnold Ivan Policarpio" <process.env.EMAIL_USER>`,
            to: email,
            subject: `Thanks for reaching out!`,
            html: `
                <div style="font-family: Arial, sans-serif; color: #333; padding: 10px;">
                    <p>Hi <strong>${name}</strong>,</p>

                    <p>Thanks for reaching out! 😊<br/>
                    I’ve received your message and will get back to you as soon as possible.</p>

                    <p>Best regards,<br/>
                    <strong>Ivan</strong></p>

                    <hr style="margin-top: 20px; border: none; border-top: 1px solid #ddd;" />
                    <p style="font-size: 12px; color: #888;">
                        This is an automated reply from Ivan’s portfolio website.
                    </p>
                </div>
            `,
        };

        const send = await transporter.sendMail(mailOptions);

        if(send){
            const sendConfirmation = await transporter.sendMail(mailOptions2);
            if(sendConfirmation){
                return Response.json({message: "Sent Successfully"}, {status: 200});
            }
            else{
                return Response.json({message: "Sent confirmation failed"}, {status: 400});
            }
        }
        else{
            return Response.json({message: "Sent Failed"}, {status: 400});
        }
    }catch(error){
        return Response.json({error: error.message}, {status: 500});
    }
    
}