// app/api/buyers/[id]/route.js
import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Create transporter for nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail', // or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Function to send buyer approval email
async function sendBuyerApprovalEmail(email, name, companyName) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'urscrap - Buyer Account Approved! Welcome to Our Platform',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background: linear-gradient(135deg, #3b82f6, #2563eb); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">urscrap</h1>
          <p style="color: #dbeafe; margin: 10px 0 0 0;">Buyer Account Approved</p>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 60px; height: 60px; background: #3b82f6; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
              <span style="color: white; font-size: 24px;">✓</span>
            </div>
            <h2 style="color: #374151; margin: 0;">Congratulations, ${name}!</h2>
          </div>
          
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            Excellent news! Your buyer account for <strong>${companyName}</strong> has been successfully approved and is now active on urscrap.
          </p>
          
          <div style="background: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0;">
            <h3 style="color: #1e40af; margin: 0 0 10px 0;">What's Next?</h3>
            <ul style="color: #1d4ed8; margin: 0; padding-left: 20px;">
              <li>Log in to your buyer dashboard</li>
              <li>Browse available products and suppliers</li>
              <li>Submit purchase requests</li>
              <li>Connect with verified sellers</li>
              <li>Manage your procurement needs</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}auth/buyer/signin" 
               style="background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Access Your Dashboard
            </a>
          </div>
          
          <p style="color: #6b7280; line-height: 1.6; font-size: 14px;">
            As a verified buyer on urscrap, you now have access to our network of trusted suppliers and can start your procurement journey with confidence.
          </p>
          
          <div style="border-top: 1px solid #e5e7eb; margin-top: 30px; padding-top: 20px; text-align: center;">
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
              © ${new Date().getFullYear()} urscrap. All rights reserved.
            </p>
            <p style="color: #9ca3af; font-size: 12px; margin: 5px 0 0 0;">
              This email was sent because your buyer account status was updated.
            </p>
          </div>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Buyer approval email sent successfully to:', email);
  } catch (error) {
    console.error('Failed to send buyer approval email:', error);
    // Don't throw error here to avoid breaking the main flow
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action } = body;

    if (!action) {
      return NextResponse.json(
        { error: 'Action is required' },
        { status: 400 }
      );
    }

    let updateData = {};
    switch (action) {
      case 'approve':
        updateData = { is_approved: true };
        break;
      case 'reject':
        updateData = { is_approved: false };
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid action. Use "approve" or "reject".' },
          { status: 400 }
        );
    }

    // Update the buyer record
    const { data, error } = await supabase
      .from('buyers')
      .update(updateData)
      .eq('id', id)
      .select(`
        id,
        user_id,
        company_name,
        buyer_name,
        is_approved,
        users!buyers_user_id_fkey (
          email,
          name
        )
      `)
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to update buyer', details: error.message },
        { status: 500 }
      );
    }

    // Send approval email if the action was 'approve' and the update was successful
    if (action === 'approve' && data.is_approved) {
      const userEmail = data.users?.email;
      const userName = data.users?.name || data.buyer_name;
      const companyName = data.company_name;

      if (userEmail) {
        // Send email asynchronously (don't wait for it to complete)
        sendBuyerApprovalEmail(userEmail, userName, companyName).catch(error => {
          console.error('Email sending failed:', error);
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: `Buyer ${action}d successfully${action === 'approve' ? '. Approval email sent.' : ''}`,
      data
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}



export async function DELETE(request, { params }) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { error: 'Buyer ID is required' },
        { status: 400 }
      )
    }

    // First, get the buyer to find the associated user_id
    const { data: buyer, error: buyerError } = await supabase
      .from('buyers')
      .select('user_id')
      .eq('id', id)
      .single()

    if (buyerError) {
      console.error('Error fetching buyer:', buyerError)
      return NextResponse.json(
        { error: 'Buyer not found' },
        { status: 404 }
      )
    }

    if (!buyer) {
      return NextResponse.json(
        { error: 'Buyer not found' },
        { status: 404 }
      )
    }

    // Start a transaction-like approach by deleting in the correct order
    // Since we don't have CASCADE, we need to manually handle related records

    // 1. Delete from deal_with_us table if any records exist
    const { error: dealError } = await supabase
      .from('deal_with_us')
      .delete()
      .eq('user_id', buyer.user_id)

    if (dealError && dealError.code !== 'PGRST116') { // PGRST116 is "no rows found" which is okay
      console.error('Error deleting deals:', dealError)
      return NextResponse.json(
        { error: 'Error deleting related records' },
        { status: 500 }
      )
    }

    // 2. Delete the buyer record
    const { error: deleteBuyerError } = await supabase
      .from('buyers')
      .delete()
      .eq('id', id)

    if (deleteBuyerError) {
      console.error('Error deleting buyer:', deleteBuyerError)
      return NextResponse.json(
        { error: 'Error deleting buyer' },
        { status: 500 }
      )
    }

    // 3. Delete the user record (this will be the final step)
    const { error: deleteUserError } = await supabase
      .from('users')
      .delete()
      .eq('id', buyer.user_id)

    if (deleteUserError) {
      console.error('Error deleting user:', deleteUserError)
      return NextResponse.json(
        { error: 'Error deleting user account' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Buyer account deleted successfully' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}