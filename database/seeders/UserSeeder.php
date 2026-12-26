<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'githubuchun308@gmail.com'],
            [
                'name' => 'ITACHI',
                'password' => Hash::make('ChangeThisPassword123!'),
            ]
        );
    }
}
