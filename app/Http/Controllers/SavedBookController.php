<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;

class SavedBookController extends Controller
{
    public function index(Request $request)
    {
        $books = $request->user()->savedBooks()->with('category')->when($request->search, function ($query, $search) {
            $query->where('title', 'like', '%' . $search . '%');
        })->when($request->category_id, function ($query, $category) {
            $query->where('category_id', $category);
        })->latest()->get();
        return response()->json($books);
    }

    public function toggle(Request $request, Book $book)
    {
        $user = $request->user();

        $saved = $user->savedBooks()
            ->where('books.id', $book->id)
            ->exists();

        if ($saved) {
            $user->savedBooks()->detach($book->id);

            return response()->json([
                'saved' => false,
                'message' => 'Kitob saqlanganlardan olib tashlandi'
            ]);
        }

        $user->savedBooks()->attach($book->id);

        return response()->json([
            'saved' => true,
            'message' => 'Kitob saqlandi'
        ]);
    }
}
