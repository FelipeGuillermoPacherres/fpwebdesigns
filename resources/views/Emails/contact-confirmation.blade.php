@extends('Emails.layout', ['emailLang' => $lang])

@section('content')
    <p style="margin:0 0 10px;color:#00c8f8;font-family:monospace;
              font-size:12px;letter-spacing:1px;">
        {{ $lang === 'en' ? 'MESSAGE RECEIVED' : 'MENSAJE RECIBIDO' }}
    </p>

    <h1 style="margin:0 0 24px;color:#f2f7fc;font-size:30px;line-height:1.2;">
        {{ $lang === 'en' ? 'Thanks for reaching out!' : '¡Gracias por escribirnos!' }}
    </h1>

    <p style="margin:0 0 16px;color:#f2f7fc;">
        {{ $lang === 'en' ? 'Hi' : 'Hola' }}, {{ $name }}.
    </p>

    <p style="margin:0 0 20px;color:#a7b4c2;">
        {{ $lang === 'en'
            ? "We've received your inquiry and will review what you have in mind."
            : 'Recibimos tu consulta y revisaremos lo que tienes en mente.' }}
    </p>

    <p style="margin:0 0 24px;color:#00c8f8;font-size:22px;font-weight:bold;">
        {{ $lang === 'en'
            ? "We'll be in touch soon."
            : 'Te contactaremos pronto.' }}
    </p>

    <p style="margin:0;color:#a7b4c2;">
        {{ $lang === 'en'
            ? 'Want to add anything? You can reply directly to this email.'
            : '¿Quieres agregar algo? Puedes responder directamente a este correo.' }}
    </p>

    <p style="margin:24px 0 0;color:#f2f7fc;">
        Felipe<br>
        <span style="color:#a7b4c2;">FP Web Designs</span>
    </p>
@endsection
