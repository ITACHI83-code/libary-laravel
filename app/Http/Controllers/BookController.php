<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookRequest;
use App\Http\Requests\UpdateBookRequest;
use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $books = Book::with('category')->when($request->search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%');
            });
        })->when($request->category_id, function ($query, $categoryId) {
            $query->where('category_id', $categoryId);
        })->latest()->get();
        return response()->json($books);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBookRequest $request)
    {
        $validated = $request->validated();

        if ($request->hasFile('cover_image')) {
            $validated['cover_image'] = $request->file('cover_image')->store('cover_images', 'public');
        }

        if ($request->hasFile('book_pdf')) {
            $validated['book_pdf'] = $request->file('book_pdf')->store('books/pdfs', 'public');
        }
        $book = $request->user()->books()->create($validated);
        return response()->json([
            'success' => true,
            'message' => 'Kitob yaratildi',
            'data' => $book
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($slug)
    {
        $book = Book::with('category')->where('slug', $slug)->firstOrFail();
        return response()->json($book);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBookRequest $request, Book $book)
    {
        $validated = $request->validated();

        $book->update($validated);
        return response()->json([
            'success' => true,
            'data' => $book
        ], 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Book $book)
    {
        $book->delete();
        return response()->json([
            'success' => true,
            'data' => $book
        ], 201);
    }
}
