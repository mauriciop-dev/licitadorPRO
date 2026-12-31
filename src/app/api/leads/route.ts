import { NextResponse } from 'next/server';
import { createClient, isSupabaseConfiguredServer } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { full_name, company_name, nit_or_country, platform, contact_info, source_route } = body;

    if (!full_name || !company_name || !nit_or_country || !platform || !contact_info) {
      return NextResponse.json(
        { error: 'Todos los campos son obligatorios.' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfiguredServer()) {
      return NextResponse.json(
        {
          ok: true,
          persisted: false,
          message:
            'Solicitud recibida. Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY para persistir en Supabase.',
        },
        { status: 201 }
      );
    }

    const supabase = await createClient();
    const { error } = await supabase.from('leads').insert([
      {
        full_name: String(full_name).trim(),
        company_name: String(company_name).trim(),
        nit_or_country: String(nit_or_country).trim(),
        platform: String(platform).trim(),
        contact_info: String(contact_info).trim(),
        source_route: String(source_route || '/').trim(),
      },
    ]);

    if (error) {
      return NextResponse.json(
        { error: 'No fue posible registrar la solicitud en este momento.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, persisted: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Formato de solicitud inválido.' },
      { status: 400 }
    );
  }
}
