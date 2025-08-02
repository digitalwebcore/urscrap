import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import path from 'path';
import bcrypt from 'bcryptjs';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role key for server-side operations
);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    const formData = await req.formData();

    // Extract form fields
    const paymentId = formData.get('paymentId');
    const orderId = formData.get('orderId');
    const signature = formData.get('signature');
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const companyName = formData.get('companyName');
    const sellerName = formData.get('sellerName');
    const address = formData.get('address');
    const gstNumber = formData.get('gstNumber');
    const phoneNumber = formData.get('phoneNumber');
    const whatsappNumber = formData.get('whatsappNumber');
    const scrapCategory = formData.get('scrapCategory');
    const selectedPlan = formData.get('selectedPlan');
    const gstCertificate = formData.get('gstCertificate');
    let selectedPlan2 = formData.get('selectedPlan2');

    selectedPlan2 = JSON.parse(selectedPlan2);
    console.log(selectedPlan2,'this is selecrted plan')

    // Validate required fields
    if (!paymentId || !orderId || !signature || !name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields',
        },
        { status: 400 }
      );
    }

    // Step 1: Verify Razorpay payment signature
    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== signature) {
      return NextResponse.json(
        {
          success: false,
          message: 'Payment verification failed',
        },
        { status: 400 }
      );
    }

    // Step 2: Fetch payment details from Razorpay
    const payment = await razorpay.payments.fetch(paymentId);

    if (payment.status !== 'captured') {
      return NextResponse.json(
        {
          success: false,
          message: 'Payment not completed',
        },
        { status: 400 }
      );
    }

    // Step 3: Check if user already exists
    const { data: existingUser, error: userCheckError } = await supabase
      .from('users')
      .select('id, email')
      .eq('email', email)
      .single();

    if (userCheckError && userCheckError.code !== 'PGRST116') {
      throw new Error('Database error while checking existing user');
    }

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: 'User with this email already exists',
        },
        { status: 400 }
      );
    }

    // Step 5: Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Step 6: Start database transaction
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert([
        {
          name: name,
          email: email,
          password: hashedPassword,
          role: 'buyer',
        }
      ])
      .select('id')
      .single();

    if (userError) {
      throw new Error(`Failed to create user: ${userError.message}`);
    }


    console.log(gstCertificate, 'GST Certificate');

    // Step 7: Create buyer record
    const { data: buyerData, error: buyerError } = await supabase
      .from('buyers')
      .insert([
        {
          user_id: userData.id,
          company_name: companyName || '',
          buyer_name: sellerName || name,
          address: address || '',
          gst_number: gstNumber || '',
          gst_certificate_url: gstCertificate || null,
          phone_number: phoneNumber || '',
          whatsapp_number: whatsappNumber || null,
          scrap_category: scrapCategory || null,
          is_approved: false, // Admin will approve later
          membership_paid: true, // Payment is verified
          orderId: orderId,
          paymentId: paymentId,
          membership_plan: selectedPlan2.id,
          membership_duration: selectedPlan2.duration,
        }
      ])
      .select('id')
      .single();

    if (buyerError) {
      // Rollback user creation if buyer creation fails
      await supabase.from('users').delete().eq('id', userData.id);
      throw new Error(`Failed to create buyer: ${buyerError.message}`);
    }

    // Step 8: Store payment information (optional - you might want a payments table)
    await logPaymentInfo(userData.id, paymentId, orderId, payment.amount, selectedPlan);

    // Step 9: Send confirmation email
    await sendConfirmationEmail(email, name, selectedPlan);

    return NextResponse.json({
      success: true,
      message: 'Registration successful! Your account is pending admin approval.',
      buyerId: buyerData.id,
      userId: userData.id,
      subscriptionStatus: 'active',
      approvalStatus: 'pending',
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Registration failed. Please contact support.',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

// Helper: Log payment information
async function logPaymentInfo(userId, paymentId, orderId, amount, plan) {
  try {
    // You might want to create a payments table for this
    console.log('Payment logged:', {
      userId,
      paymentId,
      orderId,
      amount: amount / 100, // Convert paise to INR
      plan,
      timestamp: new Date().toISOString(),
    });
    
    // Optional: Store in a payments table if you have one
    // const { error } = await supabase
    //   .from('payments')
    //   .insert([
    //     {
    //       user_id: userId,
    //       payment_id: paymentId,
    //       order_id: orderId,
    //       amount: amount / 100,
    //       plan: plan,
    //       status: 'completed',
    //     }
    //   ]);
    
  } catch (error) {
    console.error('Payment logging error:', error);
  }
}

// Helper: Send confirmation email
async function sendConfirmationEmail(email, name, plan) {
  try {
    console.log(`Sending confirmation email to ${email} for ${name} with ${plan} plan`);
    
    // Implement your email service here (SendGrid, Resend, etc.)
    // Example with a hypothetical email service:
    /*
    await emailService.send({
      to: email,
      subject: 'Registration Successful - Pending Approval',
      template: 'seller-registration-confirmation',
      data: {
        name: name,
        plan: plan,
        message: 'Your registration has been received and is pending admin approval.'
      }
    });
    */
  } catch (error) {
    console.error('Email sending error:', error);
  }
}