<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UploadController;

// Public routes
Route::get('testimonials', [TestimonialController::class, 'index']);
Route::post('testimonials', [TestimonialController::class, 'store']);
Route::get('posts', [PostController::class, 'index']);

// Admin routes (protected)
Route::middleware('auth:sanctum')->group(function () {
    // Posts
    Route::post('posts', [PostController::class, 'store']);
    Route::put('posts/{post}', [PostController::class, 'update']);
    Route::patch('posts/{post}', [PostController::class, 'update']);
    Route::delete('posts/{post}', [PostController::class, 'destroy']);
    // Testimonials
    Route::put('testimonials/{testimonial}', [TestimonialController::class, 'update']);
    Route::patch('testimonials/{testimonial}', [TestimonialController::class, 'update']);
    Route::delete('testimonials/{testimonial}', [TestimonialController::class, 'destroy']);
});

// Auth
Route::post('login', [AuthController::class, 'login']);
Route::post('upload', [UploadController::class, 'store']);
Route::post('/admin/verify-otp', [AuthController::class, 'verifyOtp']); 