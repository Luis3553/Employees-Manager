<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Department extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'departments';

    protected $fillable = [
        'department_id',
        'name',
        'location',
        'head_id'
    ];

    public function employees()
    {
        return $this->hasMany(Employee::class, 'department_id', 'department_id');
    }

    public function head()
    {
        return $this->belongsTo(Employee::class, 'head_id', 'employee_id');
    }
}
