<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Employee;
use App\Models\Department;
use App\Models\Job;
use App\Models\Salary;
use Faker\Factory as Faker;
use Illuminate\Support\Carbon;

class SeedEmployeeData extends Command
{
    protected $signature = 'seed:employees';
    protected $description = 'Seed example employees, jobs, departments and salaries';

    public function handle()
    {
        $faker = Faker::create();

        for ($i = 1; $i <= 20; $i++) {
            Department::create([
                'department_id' => $i,
                'name' => $faker->company . ' Dept',
                'location' => $faker->address,
                'head_id' => null
            ]);

            Job::create([
                'job_id' => $i,
                'title' => $faker->jobTitle,
                'min_salary' => $faker->numberBetween(2000, 5000),
                'max_salary' => $faker->numberBetween(6000, 10000)
            ]);

            Employee::create([
                'employee_id' => $i,
                'first_name' => $faker->firstName,
                'last_name' => $faker->lastName,
                'email' => $faker->unique()->safeEmail,
                'phone' => $faker->phoneNumber,
                'hire_date' => Carbon::now()->subDays(rand(0, 365))->toDateString(),
                'job_id' => $i,
                'department_id' => $i,
                'salary' => $faker->numberBetween(1000, 9000),
                'status' => $faker->randomElement(['active', 'inactive']),
                'gender' => $faker->randomElement(['male', 'female'])
            ]);
        }

        $this->info('Seeded employee data successfully.');
    }
}
