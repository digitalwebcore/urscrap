// app/api/register-buyer/route.js
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request) {
  try {
    const { 
      name, 
      email, 
      password, 
      companyName, 
      buyerName, 
      address, 
      gstNumber, 
      phoneNumber 
    } = await request.json();

    // Validate required fields
    if (!name || !email || !password || !companyName || !buyerName || !address || !phoneNumber) {
      return NextResponse.json({ 
        success: false, 
        message: 'All fields are required' 
      }, { status: 400 });
    }

    // Check if email is verified
    const { data: otpRecord, error: otpError } = await supabase
      .from('otp_verification')
      .select('*')
      .eq('email', email)
      .eq('verified', true)
      .single();

    if (otpError || !otpRecord) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email not verified. Please verify your email first.' 
      }, { status: 400 });
    }

    // Check if email already exists in users table
    const { data: existingUser } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .single();

    if (existingUser) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email already registered' 
      }, { status: 400 });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Start transaction - Create user first
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert({
        name: name,
        email: email,
        password: hashedPassword,
        role: 'buyer',
        email_verified: new Date().toISOString()
      })
      .select()
      .single();

    if (userError) {
      console.error('User creation error:', userError);
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to create user account' 
      }, { status: 500 });
    }

    // Create buyer record
    const { data: buyerData, error: buyerError } = await supabase
      .from('buyers')
      .insert({
        user_id: userData.id,
        company_name: companyName,
        buyer_name: buyerName,
        address: address,
        gst_number: gstNumber || '',
        phone_number: phoneNumber
      })
      .select()
      .single();

    if (buyerError) {
      console.error('Buyer creation error:', buyerError);
      
      // Rollback - delete the user if buyer creation failed
      await supabase
        .from('users')
        .delete()
        .eq('id', userData.id);
        
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to create buyer profile' 
      }, { status: 500 });
    }

    // Clean up OTP record
    await supabase
      .from('otp_verification')
      .delete()
      .eq('email', email);

    return NextResponse.json({ 
      success: true, 
      message: 'Buyer registration successful! You can now sign in.',
      user: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Registration failed. Please try again.' 
    }, { status: 500 });
  }
}