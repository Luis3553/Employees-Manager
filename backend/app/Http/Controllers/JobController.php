<?php

namespace App\Http\Controllers;

use App\Models\Job;
use Illuminate\Http\Request;

class JobController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search', '');

        $jobs = Job::where('title', 'like', '%' . $search . '%')
            ->orWhere('minimum_salary', 'like', '%' . $search . '%')
            ->orWhere('maximum_salary', 'like', '%' . $search . '%')
            ->get();
        return $jobs;
    }

    public function store(Request $request)
    {
        return Job::create($request->all());
    }

    public function show($id)
    {
        return Job::find($id);
    }

    public function update(Request $request, $id)
    {
        $job = Job::find($id);
        $job->update($request->all());
        return $job;
    }

    public function destroy($id)
    {
        $job = Job::destroy($id);
        return $job;
    }
}
