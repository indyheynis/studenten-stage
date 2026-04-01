<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Leerbedrijf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LeerbedrijfController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Leerbedrijf::with('studenten');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('naam_bedrijf', 'like', "%{$search}%")
                  ->orWhere('locatie_bedrijf', 'like', "%{$search}%")
                  ->orWhere('contactpersoon', 'like', "%{$search}%");
            });
        }

        if ($request->has('motivatiegesprek')) {
            $value = $request->boolean('motivatiegesprek');
            $query->where('motivatiegesprek', $value);
        }

        if ($request->has('gebeld')) {
            $value = $request->boolean('gebeld');
            if ($value) {
                $query->whereNotNull('gebeld_op');
            } else {
                $query->whereNull('gebeld_op');
            }
        }

        if ($request->has('sort')) {
            $sort = $request->sort;
            $direction = $request->get('direction', 'asc');
            $query->orderBy($sort, $direction);
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $leerbedrijven = $query->get();

        return response()->json($leerbedrijven);
    }

    public function stats(): JsonResponse
    {
        $total = Leerbedrijf::count();
        $gebeld = Leerbedrijf::whereNotNull('gebeld_op')->count();
        $motivatie = Leerbedrijf::where('motivatiegesprek', true)->count();
        $studenten = \App\Models\Student::count();

        return response()->json([
            'total' => $total,
            'gebeld' => $gebeld,
            'motivatie' => $motivatie,
            'studenten' => $studenten,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'leerbedrijf_id' => 'required|string|max:255|unique:leerbedrijven,leerbedrijf_id',
            'naam_bedrijf' => 'required|string|min:2|max:255',
            'locatie_bedrijf' => 'required|string|min:2|max:255',
            'contactpersoon' => 'required|string|min:2|max:255',
            'gebeld_op' => 'nullable|date',
            'motivatiegesprek' => 'boolean',
            'verdere_informatie' => 'nullable|string',
        ], [
            'leerbedrijf_id.required' => 'Bedrijfs-ID is verplicht',
            'leerbedrijf_id.unique' => 'Dit bedrijfs-ID bestaat al',
            'naam_bedrijf.required' => 'Naam van het bedrijf is verplicht',
            'naam_bedrijf.min' => 'Naam moet minimaal 2 tekens bevatten',
            'locatie_bedrijf.required' => 'Locatie is verplicht',
            'locatie_bedrijf.min' => 'Locatie moet minimaal 2 tekens bevatten',
            'contactpersoon.required' => 'Contactpersoon is verplicht',
            'contactpersoon.min' => 'Contactpersoon moet minimaal 2 tekens bevatten',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $leerbedrijf = Leerbedrijf::create([
            'leerbedrijf_id' => $request->leerbedrijf_id,
            'naam_bedrijf' => $request->naam_bedrijf,
            'locatie_bedrijf' => $request->locatie_bedrijf,
            'contactpersoon' => $request->contactpersoon,
            'gebeld_op' => $request->gebeld_op,
            'motivatiegesprek' => $request->boolean('motivatiegesprek'),
            'verdere_informatie' => $request->verdere_informatie,
        ]);

        return response()->json($leerbedrijf, 201);
    }

    public function show(int $id): JsonResponse
    {
        $leerbedrijf = Leerbedrijf::with('studenten')->findOrFail($id);
        return response()->json($leerbedrijf);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $leerbedrijf = Leerbedrijf::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'leerbedrijf_id' => 'required|string|max:255|unique:leerbedrijven,leerbedrijf_id,' . $id,
            'naam_bedrijf' => 'required|string|min:2|max:255',
            'locatie_bedrijf' => 'required|string|min:2|max:255',
            'contactpersoon' => 'required|string|min:2|max:255',
            'gebeld_op' => 'nullable|date',
            'motivatiegesprek' => 'boolean',
            'verdere_informatie' => 'nullable|string',
        ], [
            'leerbedrijf_id.required' => 'Bedrijfs-ID is verplicht',
            'leerbedrijf_id.unique' => 'Dit bedrijfs-ID bestaat al',
            'naam_bedrijf.required' => 'Naam van het bedrijf is verplicht',
            'naam_bedrijf.min' => 'Naam moet minimaal 2 tekens bevatten',
            'locatie_bedrijf.required' => 'Locatie is verplicht',
            'contactpersoon.required' => 'Contactpersoon is verplicht',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $leerbedrijf->update($request->all());

        return response()->json($leerbedrijf);
    }

    public function destroy(int $id): JsonResponse
    {
        $leerbedrijf = Leerbedrijf::findOrFail($id);
        $leerbedrijf->delete();

        return response()->json(null, 204);
    }

    public function toggleGebeld(Request $request, int $id): JsonResponse
    {
        $leerbedrijf = Leerbedrijf::findOrFail($id);
        $leerbedrijf->gebeld_op = $request->gebeld_op ? \Carbon\Carbon::parse($request->gebeld_op) : null;
        $leerbedrijf->save();

        return response()->json($leerbedrijf);
    }

    public function toggleMotivatiegesprek(Request $request, int $id): JsonResponse
    {
        $leerbedrijf = Leerbedrijf::findOrFail($id);
        $leerbedrijf->motivatiegesprek = $request->boolean('motivatiegesprek');
        $leerbedrijf->save();

        return response()->json($leerbedrijf);
    }
}
