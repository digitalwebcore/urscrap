import { getUserData, getUserId } from "@/helpers/userHelper";
import { supabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request) {
    // const userId = await getUserId();
    // const userData = await getUserData(userId);
    
    // if (!userData || userData.role !== 'admin') {
    //     return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403 });
    // }
    const {data, error} = await supabaseAdmin
        .from('sellers')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

    if (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ sellers: data }), { status: 200 });
}