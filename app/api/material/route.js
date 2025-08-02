import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request) {
    try {
        const { data: materials, error } = await supabaseAdmin
            .from('categories')
            .select('id, price, name');
        
        if (error) {
            console.error('Supabase error:', error);
            return new Response(
                JSON.stringify({ error: error.message }), 
                { 
                    status: 500,
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );
        }

        return new Response(JSON.stringify(materials), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (err) {
        console.error('Unexpected error:', err);
        return new Response(
            JSON.stringify({ error: 'Internal server error' }), 
            { 
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    }
}