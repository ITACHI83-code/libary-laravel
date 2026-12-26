<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Programming',
                'description' => 'Programming and software development books.',
            ],
            [
                'name' => 'Technology',
                'description' => 'Technology, IT and innovation books.',
            ],
            [
                'name' => 'Science',
                'description' => 'Scientific books and research materials.',
            ],
            [
                'name' => 'Business',
                'description' => 'Business, management and entrepreneurship books.',
            ],
            [
                'name' => 'Education',
                'description' => 'Educational and learning books.',
            ],
            [
                'name' => 'Fiction',
                'description' => 'Fiction and fantasy books.',
            ],
            [
                'name' => 'History',
                'description' => 'Historical books and biographies.',
            ],
            [
                'name' => 'Self Development',
                'description' => 'Personal growth and self improvement books.',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate([
                ...$category,
                'slug' => Str::slug($category['name']),
            ]);
        }
    }
}
