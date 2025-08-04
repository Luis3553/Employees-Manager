<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Job extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'jobs';

    protected $fillable = [
        'job_id',
        'title',
        'min_salary',
        'max_salary'
    ];

    public function employees()
    {
        return $this->hasMany(Employee::class, 'job_id', 'job_id');
    }
}
