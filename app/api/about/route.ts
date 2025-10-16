import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET about data
export async function GET() {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('about')
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch about data' },
      { status: 500 }
    );
  }
}

// PUT update about data
export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check authentication
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, bio_text, skills } = body;

    if (!id || !bio_text) {
      return NextResponse.json(
        { error: 'ID and bio_text are required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('about')
      .update({ bio_text, skills, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data, message: 'About data updated successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update about data' },
      { status: 500 }
    );
  }
}