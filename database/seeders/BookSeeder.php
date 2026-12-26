<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $books = [
            [
                'title' => 'Clean Code',
                'author' => 'Robert C. Martin',
                'publisher' => 'Prentice Hall',
                'language' => 'English',
                'publish_year' => 2008,
                'description' => 'A handbook of agile software craftsmanship.',
                'cover_image' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo1bmf_TCkaTJ5ui7AaHMomns4Xiu7HHJzNkdt4osI65slWa4sK2B_AHk&s=10',
                'book_pdf' => 'clean-code.pdf'
            ],
            [
                'title' => 'The Pragmatic Programmer',
                'author' => 'Andrew Hunt',
                'publisher' => 'Addison-Wesley',
                'language' => 'English',
                'publish_year' => 1999,
                'description' => 'A practical guide to becoming a better programmer.',
                'cover_image' => 'https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/tpp20.jpg',
                'book_pdf' => 'programmer.pdf'
            ],
            [
                'title' => 'Atomic Habits',
                'author' => 'James Clear',
                'publisher' => 'Avery',
                'language' => 'English',
                'publish_year' => 2018,
                'description' => 'An easy and proven way to build good habits.',
                'cover_image' => 'https://cdn1.bookmanager.com/i/m.php?b=rC8Hn_GwKfQ20qDdURKArA&cb=1759983258',
                'book_pdf' => 'atomic_habits.pdf'
            ],
            [
                'title' => 'Rich Dad Poor Dad',
                'author' => 'Robert Kiyosaki',
                'publisher' => 'Plata Publishing',
                'language' => 'English',
                'publish_year' => 1997,
                'description' => 'A book about financial education.',
                'cover_image' => 'https://m.media-amazon.com/images/I/81msjLeW6GL._AC_UF1000,1000_QL80_.jpg',
                'book_pdf' => 'rich-dad-poor-dad.pdf'
            ],
            [
                'title' => 'Harry Potter',
                'author' => 'J. K. Rowling',
                'publisher' => 'Bloomsbury',
                'language' => 'English',
                'publish_year' => 1997,
                'description' => 'A fantasy novel about a young wizard.',
                'cover_image' => 'https://m.media-amazon.com/images/M/MV5BNTU1MzgyMDMtMzBlZS00YzczLThmYWEtMjU3YmFlOWEyMjE1XkEyXkFqcGc@._V1_.jpg',
                'book_pdf' => 'harry_potter.pdf'
            ],
        ];

        foreach ($books as $book) {
            $slug = Str::slug($book['title']);
            $sourcePath = database_path("seeders/pdfs/{$book['book_pdf']}");
            $savedPath = null;

            if (!empty($book['book_pdf'] && File::exists($sourcePath))) {
                $targetPath = 'books/pdfs/' . $book['book_pdf'];
                Storage::disk('public')->put($targetPath, File::get($sourcePath));
                $savedPath = $targetPath;
            } else {
                $savedPath = $targetPath;
            }
            Book::updateOrCreate(
                ['slug' => $slug],
                [
                    'title' => $book['title'],
                    'author' => $book['author'],
                    'publisher' => $book['publisher'],
                    'language' => $book['language'],
                    'publish_year' => $book['publish_year'],
                    'description' => $book['description'],
                    'cover_image' => $book['cover_image'],
                    'category_id' => 1,
                    'user_id' => 1,
                    'book_pdf' => $savedPath,
                ]
            );
        }
    }
}
