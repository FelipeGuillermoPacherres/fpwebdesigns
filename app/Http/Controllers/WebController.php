<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class WebController extends Controller
{
    public function index(Request $request)
    {

        if (! $request->session()->has('lang')) {
            $browserLang = strtolower(substr(
                $request->header('Accept-Language', 'en'),
                0,
                2
            ));

            $request->session()->put(
                'lang',
                $browserLang === 'es' ? 'es' : 'en'
            );
        }

        if (! $request->session()->has('phone_country')) {
            $phoneCountry = 'US';

            // Busca una región en las preferencias del navegador.
            foreach ($request->getLanguages() as $locale) {
                $parts = preg_split('/[-_]/', $locale);

                foreach (array_slice($parts, 1) as $part) {
                    if (preg_match('/^[a-zA-Z]{2}$/', $part)) {
                        $phoneCountry = strtoupper($part);
                        break 2;
                    }
                }
            }

            $request->session()->put(
                'phone_country',
                $phoneCountry
            );
        }
        return view('Web.Index.index', [
            'lang' => $request->session()->get('lang'),
            'phoneCountry' => $request->session()->get(
                'phone_country',
                'US'
            ),
        ]);
    }

    public function changeLanguage(Request $request)
    {
        $validated = $request->validate([
            'lang' => ['required', 'in:es,en'],
        ]);

        $request->session()->put('lang', $validated['lang']);

        return response()->json(['success' => true]);
    }
}
