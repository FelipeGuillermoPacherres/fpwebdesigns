<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WebController;
use App\Http\Controllers\ContactController;

Route::get('/', [WebController::class, 'index'])->name('inicio');

Route::post('/language', [WebController::class, 'changeLanguage'])->name('language.change');

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:3,1')
    ->name('contact.store');
