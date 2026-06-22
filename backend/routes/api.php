<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\AuthController;



Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// admin feature
Route::get('/get-all-products', [ProductController::class, 'index']);
Route::get('/get-one-product/{id}', [ProductController::class, 'show']);
Route::post('/add-products', [ProductController::class, 'store']);
Route::put('/updated-product/{id}', [ProductController::class, 'update']);
Route::delete('/deleted-product/{id}', [ProductController::class, 'destroy']);

// Route::middleware('auth:sanctum')->group(function () {

// });
