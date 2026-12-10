import { NextResponse } from 'next/server';
import { Resend } from 'resend';

//YPE SAFETY - Interface untuk data form
interface ContactFormData {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

//SANITASI INPUT - Helper function
const sanitizeInput = (str: string): string => {
  if (typeof str !== 'string') return '';
  return str
    .trim()
    .replace(/[<>]/g, '');
};

//VALIDASI EMAIL FORMAT
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    // Parse body dengan type
    const body: ContactFormData = await request.json();
    
    //SANITASI - Bersihkan semua input
    const firstname = sanitizeInput(body.firstname);
    const lastname = sanitizeInput(body.lastname);
    const email = sanitizeInput(body.email).toLowerCase();
    const phone = sanitizeInput(body.phone);
    const service = sanitizeInput(body.service);
    const message = sanitizeInput(body.message);

    //VALIDASI - Field wajib
    if (!firstname || !email || !message) {
      return NextResponse.json(
        { error: 'Firstname, email, and message are required' },
        { status: 400 }
      );
    }

    //VALIDASI - Panjang karakter
    if (firstname.length < 2 || firstname.length > 50) {
      return NextResponse.json(
        { error: 'Firstname must be between 2 and 50 characters' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { error: 'Message must be between 10 and 1000 characters' },
        { status: 400 }
      );
    }

    //VALIDASI - Format email
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    //VALIDASI - Format phone (jika diisi)
    if (phone && !/^[\d\s\-\+\(\)]+$/.test(phone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    //KIRIM EMAIL MENGGUNAKAN RESEND
    const emailData = await resend.emails.send({
      from: 'Contact Form <farhanaqsalwijaya8gmail.com>', // Ganti dengan domain Anda di Resend
      to: [process.env.YOUR_EMAIL!], // Email Anda yang akan menerima pesan
      subject: `New Contact from ${firstname} ${lastname}`,
      replyTo: email,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #64ffda; padding: 20px; border-radius: 8px 8px 0 0; }
              .header h1 { margin: 0; color: #0a0a0f; }
              .content { background: #f4f4f4; padding: 30px; border-radius: 0 0 8px 8px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #64ffda; display: block; margin-bottom: 5px; }
              .value { background: white; padding: 10px; border-radius: 4px; }
              .message { background: white; padding: 15px; border-radius: 4px; min-height: 100px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📨 New Contact Form Submission</h1>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">👤 Name:</span>
                  <div class="value">${firstname} ${lastname}</div>
                </div>
                
                <div class="field">
                  <span class="label">📧 Email:</span>
                  <div class="value">${email}</div>
                </div>
                
                ${phone ? `
                <div class="field">
                  <span class="label">📱 Phone:</span>
                  <div class="value">${phone}</div>
                </div>
                ` : ''}
                
                ${service ? `
                <div class="field">
                  <span class="label">🛠️ Service:</span>
                  <div class="value">${service}</div>
                </div>
                ` : ''}
                
                <div class="field">
                  <span class="label">💬 Message:</span>
                  <div class="message">${message.replace(/\n/g, '<br>')}</div>
                </div>
                
                <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #888; font-size: 12px;">
                  Sent from your portfolio website contact form
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    console.log('Email sent successfully:', emailData);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully! I will get back to you soon.' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending message:', error);
    
    // Handle specific Resend errors
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'Email configuration error. Please contact the site administrator.' },
          { status: 500 }
        );
      }
    }
    
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}