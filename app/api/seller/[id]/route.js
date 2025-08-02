// app/api/sellers/[id]/route.js (or buyers/[id]/route.js - adjust as needed)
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

// Function to send approval email
async function sendApprovalEmail(email, name, companyName) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'urscrap - Account Approved! Welcome to Our Platform',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background: linear-gradient(135deg, #10b981, #059669); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">urscrap</h1>
          <p style="color: #d1fae5; margin: 10px 0 0 0;">Account Approved</p>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 60px; height: 60px; background: #10b981; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
              <span style="color: white; font-size: 24px;">✓</span>
            </div>
            <h2 style="color: #374151; margin: 0;">Congratulations, ${name}!</h2>
          </div>
          
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            Great news! Your seller account for <strong>${companyName}</strong> has been successfully approved and is now active on urscrap.
          </p>
          
          <div style="background: #f0fdf4; border-left: 4px solid #10b981; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0;">
            <h3 style="color: #065f46; margin: 0 0 10px 0;">What's Next?</h3>
            <ul style="color: #047857; margin: 0; padding-left: 20px;">
              <li>Log in to your seller dashboard</li>
              <li>Complete your profile setup</li>
              <li>Start listing your products</li>
              <li>Begin connecting with buyers</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}auth/seller/signin" 
               style="background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Access Your Dashboard
            </a>
          </div>
          
          <p style="color: #6b7280; line-height: 1.6; font-size: 14px;">
            If you have any questions or need assistance getting started, please don't hesitate to contact our support team.
          </p>
          
          <div style="border-top: 1px solid #e5e7eb; margin-top: 30px; padding-top: 20px; text-align: center;">
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
              © ${new Date().getFullYear()} urscrap. All rights reserved.
            </p>
            <p style="color: #9ca3af; font-size: 12px; margin: 5px 0 0 0;">
              This email was sent because your seller account status was updated.
            </p>
          </div>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Approval email sent successfully to:', email);
  } catch (error) {
    console.error('Failed to send approval email:', error);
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

    // Update the seller record
    const { data, error } = await supabase
      .from('sellers') // Changed from 'buyers' to 'sellers' - adjust as needed
      .update(updateData)
      .eq('id', id)
      .select(`
        id,
        user_id,
        company_name,
        seller_name,
        is_approved,
        users!sellers_user_id_fkey (
          email,
          name
        )
      `)
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to update seller', details: error.message },
        { status: 500 }
      );
    }

    // Send approval email if the action was 'approve' and the update was successful
    if (action === 'approve' && data.is_approved) {
      const userEmail = data.users?.email;
      const userName = data.users?.name || data.seller_name;
      const companyName = data.company_name;

      if (userEmail) {
        // Send email asynchronously (don't wait for it to complete)
        sendApprovalEmail(userEmail, userName, companyName).catch(error => {
          console.error('Email sending failed:', error);
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: `Seller ${action}d successfully${action === 'approve' ? '. Approval email sent.' : ''}`,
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
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: 'Seller ID is required' },
        { status: 400 }
      );
    }

    // First, get the seller to find the associated user_id and get posts
    const { data: seller, error: sellerError } = await supabase
      .from('sellers')
      .select('user_id, company_name, id')
      .eq('id', id)
      .single();

    if (sellerError) {
      console.error('Error fetching seller:', sellerError);
      return NextResponse.json(
        { error: 'Seller not found' },
        { status: 404 }
      );
    }

    if (!seller) {
      return NextResponse.json(
        { error: 'Seller not found' },
        { status: 404 }
      );
    }

    // Get all posts by this seller
    const { data: posts, error: postsError } = await supabase
      .from('posts')
      .select('id')
      .eq('seller_id', seller.id);

    if (postsError) {
      console.error('Error fetching posts:', postsError);
      return NextResponse.json(
        { error: 'Failed to fetch seller posts' },
        { status: 500 }
      );
    }

    // Delete in the correct order to avoid foreign key constraint violations
    
    // 1. Delete all deal_with_us records for this seller's posts
    if (posts && posts.length > 0) {
      const postIds = posts.map(post => post.id);
      
      const { error: dealError } = await supabase
        .from('deal_with_us')
        .delete()
        .in('post_id', postIds);

      if (dealError) {
        console.error('Error deleting deals:', dealError);
        return NextResponse.json(
          { error: 'Failed to delete associated deals' },
          { status: 500 }
        );
      }
    }

    // 2. Delete all deal_with_us records for this user (as buyer)
    const { error: userDealsError } = await supabase
      .from('deal_with_us')
      .delete()
      .eq('user_id', seller.user_id);

    if (userDealsError) {
      console.error('Error deleting user deals:', userDealsError);
      return NextResponse.json(
        { error: 'Failed to delete user deals' },
        { status: 500 }
      );
    }

    // 3. Delete all posts by this seller (this should work now that deals are deleted)
    const { error: postsDeleteError } = await supabase
      .from('posts')
      .delete()
      .eq('seller_id', seller.id);

    if (postsDeleteError) {
      console.error('Error deleting posts:', postsDeleteError);
      return NextResponse.json(
        { error: 'Failed to delete seller posts' },
        { status: 500 }
      );
    }

    // 4. Delete the seller record
    const { error: sellerDeleteError } = await supabase
      .from('sellers')
      .delete()
      .eq('id', seller.id);

    if (sellerDeleteError) {
      console.error('Error deleting seller:', sellerDeleteError);
      return NextResponse.json(
        { error: 'Failed to delete seller record' },
        { status: 500 }
      );
    }

    // 5. Finally, delete the user account
    const { error: userDeleteError } = await supabase
      .from('users')
      .delete()
      .eq('id', seller.user_id);

    if (userDeleteError) {
      console.error('Error deleting user:', userDeleteError);
      return NextResponse.json(
        { error: 'Failed to delete user account' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        message: 'Seller account deleted successfully',
        deletedSeller: seller.company_name
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error in DELETE /api/seller/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}