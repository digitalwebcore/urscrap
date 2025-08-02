import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";

// GET - Fetch all materials
export async function GET(request) {
    try {
        const { error, data } = await supabaseAdmin
            .from("categories")
            .select("*")
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching materials:', error);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ data });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

// POST - Create new material
export async function POST(request) {
    try {
        const body = await request.json();
        const { name, price } = body;

        // Validate required fields
        if (!name || !name.trim()) {
            return NextResponse.json({ error: "Material name is required" }, { status: 400 });
        }

        if (price === undefined || price === null || price < 0) {
            return NextResponse.json({ error: "Valid price is required" }, { status: 400 });
        }

        const { error, data } = await supabaseAdmin
            .from("categories")
            .insert([
                {
                    name: name.trim(),
                    price: parseFloat(price)
                }
            ])
            .select()
            .single();

        if (error) {
            console.error('Error creating material:', error);
            
            // Handle unique constraint violation
            if (error.code === '23505') {
                return NextResponse.json({ error: "A material with this name already exists" }, { status: 409 });
            }
            
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ 
            message: "Material created successfully", 
            data 
        }, { status: 201 });

    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

// PUT - Update material price
export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, price } = body;

        // Validate required fields
        if (!id) {
            return NextResponse.json({ error: "Material ID is required" }, { status: 400 });
        }

        if (price === undefined || price === null || price < 0) {
            return NextResponse.json({ error: "Valid price is required" }, { status: 400 });
        }

        console.log('Updating material:', { id, price });

        const { error, data } = await supabaseAdmin
            .from("categories")
            .update({ price: parseFloat(price) })
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        if (!data) {
            return NextResponse.json({ error: "Material not found" }, { status: 404 });
        }

        return NextResponse.json({ 
            message: "Material price updated successfully", 
            data 
        });

    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

// DELETE - Delete material
export async function DELETE(request) {
    try {
        const body = await request.json();
        const { id } = body;

        // Validate required fields
        if (!id) {
            return NextResponse.json({ error: "Material ID is required" }, { status: 400 });
        }

        console.log('Deleting material:', { id });

        const { error, data } = await supabaseAdmin
            .from("categories")
            .delete()
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        if (!data) {
            return NextResponse.json({ error: "Material not found" }, { status: 404 });
        }

        return NextResponse.json({ 
            message: "Material deleted successfully", 
            data 
        });

    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}