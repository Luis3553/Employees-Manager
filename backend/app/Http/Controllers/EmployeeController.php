<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;


class EmployeeController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search', '');

        $employees = Employee::with(['job', 'department'])
            ->where('first_name', 'like', '%' . $search . '%')
            ->orWhere('last_name', 'like', '%' . $search . '%')
            ->orWhere('email', 'like', '%' . $search . '%')
            ->orWhere('phone', 'like', '%' . $search . '%')
            ->get();

        $employees = $employees->map(function ($employee) {
            return [
                'id' => $employee->id,
                'employee_id' => $employee->employee_id,
                'name' => "$employee->first_name" . " " . "$employee->last_name",
                'job' => $employee->job->title,
                'department' => $employee->department->name,
                'salary' => $employee->salary
            ];
        });

        return $employees;
    }


    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'first_name' => 'required|string',
                'last_name' => 'required|string',
                'email' => 'required|email|unique:employees',
                'phone' => 'nullable|string',
                'hire_date' => 'required|date',
                'job_id' => 'required|integer|exists:jobs,job_id',
                'department_id' => 'required|integer|exists:departments,department_id',
                'salary' => 'required|numeric|min:500',
                'gender' => 'required|in:male,female',
                'status' => 'required|in:active,inactive'
            ]);

            Log::info($validated);

            // Create employee after validation
            $employee = Employee::create($request->all());

            return response()->json([
                'id' => $employee->id,
                'name' => "$employee->first_name $employee->last_name",
                'job' => $employee->job->title,
                'department' => $employee->department->name,
                'salary' => $employee->salary
            ]);
        } catch (ValidationException $e) {
            // If validation fails, return the errors to the client
            return response()->json([
                'message' => 'The given data was invalid.',
                'errors' => $e->errors()
            ], 422); // 422 is the standard HTTP code for validation errors
        }
    }


    public function show($id)
    {
        return response()->json(Employee::find($id));
    }

    public function update(Request $request, $id)
    {
        $employee = Employee::find($id);
        $employee->update($request->all());

        return response()->json([
            'id' => $employee->id,
            'name' => "$employee->first_name" . " " . "$employee->last_name",
            'job' => $employee->job->title,
            'department' => $employee->department->name,
            'salary' => $employee->salary
        ], 200);
    }

    public function destroy($id)
    {
        $employee = Employee::destroy($id);
        return response()->json($employee);
    }
}
