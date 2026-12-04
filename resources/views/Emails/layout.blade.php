<!DOCTYPE html>
<html lang="{{ $emailLang ?? 'es' }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>FP Web Designs</title>
</head>

<body style="margin:0;padding:0;background-color:#0b0f14;">
<table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    style="background-color:#0b0f14;"
>
    <tr>
        <td align="center" style="padding:32px 12px;">
            <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="max-width:600px;background-color:#19222d;
                           border:1px solid #34414f;border-radius:20px;"
            >
                <tr>
                    <td style="padding:32px;font-family:Arial,Helvetica,sans-serif;
                                   color:#f2f7fc;font-size:16px;line-height:1.7;">

                        <p style="margin:0 0 32px;color:#00c8f8;
                                      font-family:monospace;font-size:14px;
                                      letter-spacing:2px;">
                            &lt;/&gt; FP WEB DESIGNS
                        </p>

                        @yield('content')

                        <table
                            role="presentation"
                            width="100%"
                            cellpadding="0"
                            cellspacing="0"
                            style="margin-top:32px;border-top:1px solid #34414f;"
                        >
                            <tr>
                                <td style="padding-top:20px;">
                                    <p style="margin:0;color:#a7b4c2;font-size:13px;">
                                        Your vision. Built without limits.
                                    </p>

                                    <a
                                        href="https://fp-webdesigns.com"
                                        style="color:#00c8f8;font-size:13px;
                                                   text-decoration:none;"
                                    >
                                        fp-webdesigns.com
                                    </a>
                                </td>
                            </tr>
                        </table>

                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
