import { NextRequest, NextResponse } from 'next/server';
import { supabase, BUSINESSES_TABLE } from '@/lib/supabase';
import { Business } from '@/types/business';

// GET - Tüm işletmeleri getir
export async function GET() {
  try {
    const { data, error } = await supabase
      .from(BUSINESSES_TABLE)
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error fetching businesses:', error);
    return NextResponse.json([], { status: 500 });
  }
}

// POST - Yeni işletme ekle
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.name) {
      return NextResponse.json(
        { error: 'İşletme adı gereklidir' },
        { status: 400 }
      );
    }

    // ID yoksa otomatik oluştur
    let id = body.id || body.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    // ID çakışması varsa sonuna sayı ekle
    let counter = 1;
    let originalId = id;
    let exists = true;
    
    while (exists) {
      const { data } = await supabase
        .from(BUSINESSES_TABLE)
        .select('id')
        .eq('id', id)
        .single();
      
      if (!data) {
        exists = false;
      } else {
        id = `${originalId}-${counter}`;
        counter++;
      }
    }

    const newBusiness: Business = {
      id: id,
      name: body.name,
      lat: body.lat || 0,
      lng: body.lng || 0,
      links: body.links || {},
    };

    const { data, error } = await supabase
      .from(BUSINESSES_TABLE)
      .insert([newBusiness])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error('Error creating business:', error);
    return NextResponse.json(
      { error: error.message || 'İşletme eklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

// PUT - İşletme güncelle
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.id) {
      return NextResponse.json(
        { error: 'İşletme ID gereklidir' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from(BUSINESSES_TABLE)
      .update({
        name: body.name,
        lat: body.lat,
        lng: body.lng,
        links: body.links,
      })
      .eq('id', body.id)
      .select()
      .single();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: 'İşletme bulunamadı' },
        { status: 404 }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error updating business:', error);
    return NextResponse.json(
      { error: error.message || 'İşletme güncellenirken hata oluştu' },
      { status: 500 }
    );
  }
}

// DELETE - İşletme sil
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'İşletme ID gereklidir' },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from(BUSINESSES_TABLE)
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error deleting business:', error);
    return NextResponse.json(
      { error: error.message || 'İşletme silinirken hata oluştu' },
      { status: 500 }
    );
  }
}
