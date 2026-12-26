<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SavedBookController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::apiResource('categories', CategoryController::class);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/profile', [ProfileController::class, 'updateName']);
    Route::put('/profile/password', [ProfileController::class, 'updatePassword']);
    Route::put('/profile/image', [ProfileController::class, 'updateAvatar']);
    Route::get('/saved_books', [SavedBookController::class, 'index']);
    Route::post('/saved_books/{book}/toggle', [SavedBookController::class, 'toggle']);
    Route::post('/books', [BookController::class, 'store']);
});
Route::get('/books', [BookController::class, 'index']);
Route::get('/books/{book}', [BookController::class, 'show']);
