<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreBookRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'min:10'],
            'author' => ['required', 'string', 'max:255'],
            'category_id' => ['required', 'exists:categories,id'],
            'publisher' => ['required', 'string', 'max:255'],
            'language' => ['required', 'string', 'max:255'],
            'publish_year' => ['required', 'integer'],
            'cover_image' => ['required', 'image', 'mimes:jpg,png,webp', 'max:5048'],
            'book_pdf' => ['required', 'mimes:pdf'],
        ];
    }
}
