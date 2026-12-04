<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Throwable;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $lang = $request->input('lang') === 'en' ? 'en' : 'es';

        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:100'],
            'email' => [
                'nullable',
                'required_without:phone',
                'email:rfc',
                'max:254',
            ],
            'phone' => [
                'nullable',
                'required_without:email',
                'string',
                'regex:/^\+[1-9][0-9]{6,14}$/',
            ],
            'phone_country' => [
                'nullable',
                'string',
                'regex:/^[A-Z]{2}$/',
            ],
            'message' => ['required', 'string', 'max:3000'],
            'lang' => ['required', 'in:es,en'],
            'website' => ['nullable', 'string', 'max:0'],
        ], $lang === 'es' ? [
            'required' => 'Este campo es obligatorio.',
            'required_without' => 'Completa tu correo o teléfono.',
            'email' => 'Escribe un correo válido.',
            'regex' => 'El formato no es válido.',
            'max' => 'El campo supera el tamaño permitido.',
        ] : [
            'required' => 'This field is required.',
            'required_without' => 'Enter your email or phone number.',
            'email' => 'Enter a valid email address.',
            'regex' => 'The format is invalid.',
            'max' => 'This field exceeds the allowed length.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $lang === 'es'
                    ? 'Revisa los campos indicados.'
                    : 'Please check the highlighted fields.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $validated = $validator->validated();

        $contact = [
            'name' => trim($validated['name']),
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'phone_country' => $validated['phone_country'] ?? null,
            'message' => trim($validated['message']),
        ];

        // Primero envía la solicitud a Felipe.
        try {
            Mail::send(
                'Emails.contact-inquiry',
                ['contact' => $contact],
                function (Message $mail) use ($contact) {
                    $mail->to('felipe.pacherres@gmail.com')
                        ->subject('Nueva consulta | FP Web Designs');

                    if ($contact['email']) {
                        $mail->replyTo($contact['email']);
                    }
                }
            );
        } catch (Throwable $exception) {
            report($exception);

            return response()->json([
                'message' => $lang === 'es'
                    ? 'No pudimos enviar tu solicitud. Inténtalo nuevamente.'
                    : 'We could not send your inquiry. Please try again.',
            ], 503);
        }

        // La confirmación solo se envía si dejó un correo.
        $confirmationSent = false;

        if ($contact['email']) {
            try {
                Mail::send(
                    'Emails.contact-confirmation',
                    [
                        'name' => $contact['name'],
                        'lang' => $lang,
                    ],
                    function (Message $mail) use ($contact, $lang) {
                        $mail->to($contact['email'])
                            ->replyTo('felipe.pacherres@gmail.com')
                            ->subject(
                                $lang === 'es'
                                    ? 'Te contactaremos pronto | FP Web Designs'
                                    : "We'll be in touch soon | FP Web Designs"
                            );
                    }
                );

                $confirmationSent = true;
            } catch (Throwable $exception) {
                // Tu solicitud ya llegó: no pedimos reenviarla
                // si falla únicamente la confirmación al cliente.
                report($exception);

                Log::warning(
                    'Contact inquiry sent, but customer confirmation failed.'
                );
            }
        }

        return response()->json([
            'success' => true,
            'confirmation_sent' => $confirmationSent,
        ]);
    }
}
