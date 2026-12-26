<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateProfileAvatarRequest;
use App\Http\Requests\UpdateProfileNameRequest;
use App\Http\Requests\UpdateProfilePasswordRequest;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    public function updateName(UpdateProfileNameRequest $request)
    {
        $user = $request->user();
        $validated = $request->validated();
        $user->name = $validated['name'];
        $user->save();
        return response()->json([
            'success' => true,
        ], 200);
    }

    public function updatePassword(UpdateProfilePasswordRequest $request)
    {
        $user = $request->user();
        $validated = $request->validated();
        $user->password = Hash::make($validated['password']);
        $user->save();
        return response()->json([
            'success' => true,
        ], 200);
    }

    public function updateAvatar(UpdateProfileAvatarRequest $request)
    {
        $user = $request->user();
        $request->validated();
        if ($request->hasFile('image')) {
            if ($user->image && Storage::disk('public')->exists($user->image)) {
                Storage::disk('public')->delete($user->image);
            }

            $user->image = $request->file('image')->store('avatars', 'public');
            $user->save();
        }
        return response()->json([
            'success' => true,
        ], 200);
    }
}
