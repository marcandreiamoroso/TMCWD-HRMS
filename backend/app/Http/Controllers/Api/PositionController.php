<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Position;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PositionController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Position::all()
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255|unique:positions,title',
            'description' => 'nullable|string',
        ]);

        $position = Position::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Position created successfully.',
            'data' => $position
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $position = Position::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $position
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $position = Position::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255|unique:positions,title,' . $id,
            'description' => 'sometimes|nullable|string',
        ]);

        $position->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Position updated successfully.',
            'data' => $position
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $position = Position::findOrFail($id);

        $position->delete();

        return response()->json([
            'success' => true,
            'message' => 'Position deleted successfully.'
        ]);
    }
}
