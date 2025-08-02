// app/api/verify-otp/route.js
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request) {
  try {
    const { email, otp } = await request.json();
    
    if (!email || !otp) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email and OTP are required' 
      }, { status: 400 });
    }

    // Get OTP record from database
    const { data: otpRecord, error: otpError } = await supabase
      .from('otp_verification')
      .select('*')
      .eq('email', email)
      .eq('otp', otp)
      .single();

    if (otpError || !otpRecord) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid OTP' 
      }, { status: 400 });
    }

    // Check if OTP is expired
    const now = new Date();
    const expiryTime = new Date(otpRecord.expires_at);
    
    if (now > expiryTime) {
      // Delete expired OTP
      await supabase
        .from('otp_verification')
        .delete()
        .eq('email', email);
        
      return NextResponse.json({ 
        success: false, 
        message: 'OTP has expired. Please request a new one.' 
      }, { status: 400 });
    }

    // Check if already verified
    if (otpRecord.verified) {
      return NextResponse.json({ 
        success: false, 
        message: 'OTP already used' 
      }, { status: 400 });
    }

    // Mark OTP as verified
    const { error: updateError } = await supabase
      .from('otp_verification')
      .update({ verified: true })
      .eq('email', email)
      .eq('otp', otp);

    if (updateError) {
      console.error('Update OTP error:', updateError);
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to verify OTP' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Email verified successfully' 
    });

  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to verify OTP. Please try again.' 
    }, { status: 500 });
  }
}