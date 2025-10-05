<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use App\Mail\AdminOtpMail;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        Log::info('Login attempt', ['request' => $request->all()]);
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $credentials['email'])->first();
        if (!$user) {
            Log::warning('Login failed: user not found', ['email' => $credentials['email']]);
            return response()->json(['message' => 'User not found.'], 401);
        }
        if (!$user->is_admin) {
            Log::warning('Login failed: not an admin', ['email' => $credentials['email']]);
            return response()->json(['message' => 'Not an admin.'], 401);
        }
        if (!\Illuminate\Support\Facades\Hash::check($credentials['password'], $user->password)) {
            Log::warning('Login failed: invalid password', ['email' => $credentials['email']]);
            return response()->json(['message' => 'Invalid password.'], 401);
        }

        // Generate OTP, store in cache, and send email
        $otp = random_int(100000, 999999);
        $cacheKey = 'admin_otp_' . $user->id;
        Cache::put($cacheKey, [
            'otp' => $otp,
            'created_at' => now()
        ], now()->addMinutes(10));
        Mail::to('sushilsemlani@gmail.com')->send(new AdminOtpMail($otp));
        Log::info('OTP sent to admin email', ['email' => $user->email, 'user_id' => $user->id, 'otp' => $otp]);
        return response()->json(['status' => 'otp_required', 'message' => 'OTP sent to admin email.'], 200);
    }

    public function verifyOtp(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'otp' => 'required|digits:6',
        ]);
        $user = User::where('email', $credentials['email'])->first();
        if (!$user || !$user->is_admin) {
            return response()->json(['message' => 'Invalid user.'], 401);
        }
        $cacheKey = 'admin_otp_' . $user->id;
        $data = Cache::get($cacheKey);
        if (!$data || $data['otp'] != $credentials['otp']) {
            return response()->json(['message' => 'Invalid or expired OTP.'], 401);
        }
        // OTP is valid, remove it from cache
        Cache::forget($cacheKey);
        $token = $user->createToken('admin-token')->plainTextToken;
        Log::info('OTP verified, login successful', ['email' => $user->email, 'user_id' => $user->id]);
        return response()->json([
            'token' => $token,
            'user' => $user,
        ]);
    }
} 