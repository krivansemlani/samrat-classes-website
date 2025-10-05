<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    public function store(Request $request)
    {
        try {
            $request->validate([
                'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:4096',
            ]);
            $filename = uniqid() . '.' . $request->file('image')->getClientOriginalExtension();
            Log::info('About to store file: ' . $filename);
            $path = $request->file('image')->storeAs('public/storage', $filename);
            $fullPath = storage_path('app/' . $path);
            Log::info('Stored file path: ' . $path . ' | Full path: ' . $fullPath . ' | Exists? ' . (file_exists($fullPath) ? 'yes' : 'no'));
            $url = Storage::url($path);
            return response()->json(['url' => $url]);
        } catch (\Exception $e) {
            Log::error('Upload failed: ' . $e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
