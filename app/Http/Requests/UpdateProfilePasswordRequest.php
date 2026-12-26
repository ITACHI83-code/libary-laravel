<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProfilePasswordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'current_password' => ['required', 'string', 'current_password'],
            'password' => ['required', 'string', 'min:6', 'confirmed', 'different:current_password'],
        ];
    }

    public function messages(): array
    {
        return [
            'current_password.required' => 'Joriy parol kiritilishi majburiy',
            'current_password.current_password' => 'Joriy parol noto‘g‘ri',
            'password.required' => 'Yangi parol kiritilishi majburiy',
            'password.min' => 'Parol eng kamida 6 ta belgidan iborat bo‘lishi kerak',
            'password.confirmed' => 'Parol tasdiqlanmadi (ikkalasi bir xil bo‘lishi kerak)',
            'password.different' => 'Yangi parol joriy paroldan farq qilishi kerak',
        ];
    }
}
