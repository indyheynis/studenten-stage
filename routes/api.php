<?php

use App\Http\Controllers\Api\LeerbedrijfController;
use App\Http\Controllers\Api\StudentController;
use Illuminate\Support\Facades\Route;

Route::apiResource('leerbedrijven', LeerbedrijfController::class);
Route::patch('leerbedrijven/{id}/toggle-gebeld', [LeerbedrijfController::class, 'toggleGebeld']);
Route::patch('leerbedrijven/{id}/toggle-motivatiegesprek', [LeerbedrijfController::class, 'toggleMotivatiegesprek']);
Route::get('leerbedrijven/{id}/show', [LeerbedrijfController::class, 'show']);

Route::apiResource('studenten', StudentController::class);
