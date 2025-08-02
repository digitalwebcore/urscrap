import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import bcrypt from 'bcrypt';
import { logLogin } from '@/helpers/loginHelper';

export const options = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "email", placeholder: "example@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                const { email, password, userType } = credentials;
                console.log('CredentialsProvider authorize called with:', { email, userType });

                // Fetch the user from supabaseAdmin based on the email
                const { data: user, error } = await supabaseAdmin
                    .from('users')
                    .select('*')
                    .eq('email', email)
                    .eq('role', userType)
                    .single();

                if (error || !user) {
                    await logLogin(null, 'failed', 'Invalid email or user not found');
                    throw new Error('Invalid email or user not found');
                }

                if(userType === 'seller'){
                    const {data: seller, error: sellerError} = await supabaseAdmin
                        .from('sellers')
                        .select('*')
                        .eq('user_id', user.id)
                        .single();
                    console.log('Seller data:', seller);
                    
                    if(sellerError || !seller) {
                        await logLogin(user.id, 'failed', 'Seller not found for user');
                        throw new Error('Seller not found for user');
                    }

                    if(seller.is_approved === false || seller.is_approved === null) {
                        await logLogin(user.id, 'failed', 'Seller account not approved');
                        throw new Error('Seller account not approved');
                    }
                }

                // Verify the password using bcrypt
                const isValidPassword = await bcrypt.compare(password, user.password);
                if (!isValidPassword) {
                    await logLogin(user.id, 'failed', 'Invalid password');
                    throw new Error('Invalid password');
                }

                // Update last login (using created_at as last_login based on your update logic)
                await supabaseAdmin
                    .from('users')
                    .update({ created_at: new Date().toISOString() })
                    .eq('id', user.id);

                // Log successful login
                await logLogin(user.id, 'success');

                // Return user data on successful login
                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    image: user.image,
                    role: user.role // Single role from users table
                };
            }
        })
    ],

    secret: process.env.NEXTAUTH_SECRET,
    cookies: {
        sessionToken: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.session-token`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        },
        callbackUrl: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.callback-url`,
            options: {
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        },
        csrfToken: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.csrf-token`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        },
        pkceCodeVerifier: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.pkce.code_verifier`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        },
        state: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.state`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        },
        nonce: {
            name: `${process.env.NODE_ENV === "production" ? "__Secure-" : ""}next-auth.nonce`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: process.env.NODE_ENV === 'production'
            }
        }
    },

    callbacks: {
        async signIn({ user, account, profile }) {
            if (account.provider === 'google') {
                try {
                    // Check if the user exists in users table
                    const { data: existingUser, error: userError } = await supabaseAdmin
                        .from('users')
                        .select('*')
                        .eq('email', user.email)
                        .single();

                    let dbUser;

                    if (existingUser) {
                        // User exists, update email_verified and last login
                        const { data: updatedUser } = await supabaseAdmin
                            .from('users')
                            .update({ 
                                email_verified: new Date().toISOString(),
                                created_at: new Date().toISOString(), // Using as last_login
                                image: user.image || existingUser.image,
                                name: user.name || existingUser.name
                            })
                            .eq('id', existingUser.id)
                            .select('*')
                            .single();

                        await logLogin(existingUser.id, 'success');
                        dbUser = updatedUser || existingUser;
                    } else {
                        // Create a new user
                        const { data: newUser, error: createError } = await supabaseAdmin
                            .from('users')
                            .insert([{
                                name: user.name,
                                email: user.email,
                                email_verified: new Date().toISOString(),
                                image: user.image,
                                password: null, // OAuth users don't need passwords
                                role: 'buyer', // Default role
                                created_at: new Date().toISOString()
                            }])
                            .select('*')
                            .single();

                        if (createError) {
                            await logLogin(null, 'failed', `Google sign-in error: ${createError.message}`);
                            throw createError;
                        }

                        await logLogin(newUser.id, 'success');
                        dbUser = newUser;
                    }

                    // Update the NextAuth user object with database info
                    user.id = dbUser.id;
                    user.role = dbUser.role;
                    user.name = dbUser.name;
                    user.image = dbUser.image;

                    return true;
                } catch (error) {
                    console.error('Google sign-in error:', error);
                    await logLogin(null, 'failed', `Google sign-in error: ${error.message}`);
                    return false;
                }
            }
            return true;
        },

        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
                token.name = user.name;
                token.image = user.image;

                if (account) {
                    token.provider = account.provider;
                }
            }
            return token;
        },

        async session({ session, token }) {
            if (session?.user) {
                session.user.id = token.id;
                session.user.role = token.role;
                session.user.provider = token.provider;

                // Set user context for RLS policies
                if (token.id && token.role) {
                    try {
                        await supabaseAdmin.rpc('set_user_context', {
                            user_id: token.id,
                            user_role: token.role
                        });
                    } catch (error) {
                        console.error('Error setting user context:', error);
                    }
                }
            }
            return session;
        }
    },

    pages: {
        signIn: ['/api/auth/signin','/auth/admin/signin'],
        error: '/api/auth/error',
    },
    debug: process.env.NODE_ENV !== 'production',
};