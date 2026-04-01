<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class StudentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Student::with('leerbedrijf');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('naam', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('leerbedrijf_id')) {
            $query->where('leerbedrijf_id', $request->leerbedrijf_id);
        }

        $studenten = $query->orderBy('created_at', 'desc')->get();

        return response()->json($studenten);
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'naam' => 'required|string|min:2|max:255',
            'email' => 'required|email|unique:students,email',
            'leerbedrijf_id' => 'nullable|exists:leerbedrijven,id',
            'status' => 'in:actief,afgerond,gestopt',
        ], [
            'naam.required' => 'Naam is verplicht',
            'naam.min' => 'Naam moet minimaal 2 tekens bevatten',
            'email.required' => 'E-mailadres is verplicht',
            'email.email' => 'Voer een geldig e-mailadres in',
            'email.unique' => 'Dit e-mailadres is al in gebruik',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $student = Student::create([
            'naam' => $request->naam,
            'email' => $request->email,
            'leerbedrijf_id' => $request->leerbedrijf_id,
            'status' => $request->status ?? 'actief',
        ]);

        return response()->json($student->load('leerbedrijf'), 201);
    }

    public function show(int $id): JsonResponse
    {
        $student = Student::with('leerbedrijf')->findOrFail($id);
        return response()->json($student);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $student = Student::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'naam' => 'sometimes|string|min:2|max:255',
            'email' => 'sometimes|email|unique:students,email,' . $id,
            'leerbedrijf_id' => 'nullable|exists:leerbedrijven,id',
            'status' => 'in:actief,afgerond,gestopt',
        ], [
            'naam.min' => 'Naam moet minimaal 2 tekens bevatten',
            'email.email' => 'Voer een geldig e-mailadres in',
            'email.unique' => 'Dit e-mailadres is al in gebruik',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $student->update($request->all());

        return response()->json($student->load('leerbedrijf'));
    }

    public function destroy(int $id): JsonResponse
    {
        $student = Student::findOrFail($id);
        $student->delete();

        return response()->json(null, 204);
    }
}
