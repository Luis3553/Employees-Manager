<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class DepartmentController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search', '');

        $departments = Department::where('location', 'like', '%' . $search . '%')
            ->orWhere('name', 'like', '%' . $search . '%')
            ->get();

        $departments = $departments->map(function ($department) {
            $headName = $department->head
                ? $department->head->first_name . ' ' . $department->head->last_name
                : null;

            return [
                'id' => $department->id,
                'department_id' => $department->department_id,
                'name' => $department->name,
                'head' => $headName,
                'location' => $department->location,
            ];
        });
        return $departments;
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string',
                'location' => 'required|string',
                'head_id' => 'nullable|integer|exists:employees,employee_id',
            ]);

            $Department = Department::create($request->all());

            $headName = $Department->head
                ? $Department->head->first_name . ' ' . $Department->head->last_name
                : null;

            return response()->json([
                'id' => $Department->id,
                'name' => "$Department->name",
                'location' => $Department->location,
                'head' => $headName
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'The given data was invalid.',
                'errors' => $e->errors()
            ], 422); // 422 is the standard HTTP code for validation errors
        }
    }

    public function show($id)
    {
        return Department::find($id);
    }

    public function update(Request $request, $id)
    {
        $department = Department::findOrFail($id);
        $department->update($request->all());

        $department->load('head');

        $headName = $department->head
            ? $department->head->first_name . ' ' . $department->head->last_name
            : null;

        return response()->json([
            'id' => $department->id,
            'name' => $department->name,
            'location' => $department->location,
            'head' => $headName,
        ]);
    }

    public function destroy($id)
    {
        return Department::destroy($id);
    }
}
