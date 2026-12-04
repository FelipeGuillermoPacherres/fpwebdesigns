@extends('Emails.layout', ['emailLang' => 'es'])

@section('content')
    <p style="margin:0 0 10px;color:#00c8f8;font-family:monospace;
              font-size:12px;letter-spacing:1px;">
        NUEVA CONSULTA
    </p>

    <h1 style="margin:0 0 24px;color:#f2f7fc;font-size:28px;line-height:1.2;">
        Alguien quiere trabajar contigo.
    </h1>

    <p style="margin:0 0 6px;color:#a7b4c2;font-size:13px;">
        Nombre
    </p>

    <p style="margin:0 0 20px;color:#f2f7fc;">
        {{ $contact['name'] }}
    </p>

    <p style="margin:0 0 6px;color:#a7b4c2;font-size:13px;">
        Correo electrónico
    </p>

    <p style="margin:0 0 20px;color:#f2f7fc;overflow-wrap:anywhere;">
        {{ $contact['email'] ?: 'No proporcionado' }}
    </p>

    <p style="margin:0 0 6px;color:#a7b4c2;font-size:13px;">
        Teléfono / WhatsApp
    </p>

    <p style="margin:0 0 20px;color:#f2f7fc;">
        {{ $contact['phone'] ?: 'No proporcionado' }}

        @if ($contact['phone_country'])
            <span style="color:#a7b4c2;">
                ({{ $contact['phone_country'] }})
            </span>
        @endif
    </p>

    <p style="margin:0 0 6px;color:#a7b4c2;font-size:13px;">
        Mensaje
    </p>

    <div style="padding:20px;background-color:#0b0f14;
                border-radius:12px;color:#f2f7fc;overflow-wrap:anywhere;">
        {!! nl2br(e($contact['message'])) !!}
    </div>

    @if ($contact['phone'])
        <p style="margin:28px 0 0;">
            <a
                href="https://wa.me/{{ preg_replace('/\D/', '', $contact['phone']) }}"
                style="display:inline-block;padding:12px 20px;
                       background-color:#00c8f8;border-radius:8px;
                       color:#0b0f14;font-weight:bold;text-decoration:none;"
            >
                Contactar por WhatsApp
            </a>
        </p>
    @endif
@endsection
