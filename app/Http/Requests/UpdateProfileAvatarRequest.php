<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileAvatarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'image.required' => 'Rasm yuklash majburiy',
            'image.image' => 'Fayl rasm formatida bo‘lishi kerak',
            'image.mimes' => 'Rasm faqat jpeg, png, jpg, gif yoki svg formatida bo‘lishi kerak',
            'image.max' => 'Rasm hajmi 2 MB dan oshmasligi kerak',
        ];
    }
}
