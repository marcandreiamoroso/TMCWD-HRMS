<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('employees', function (Blueprint $table) {
            $table->id();

            $table->string('employee_number')->unique();

            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');
            $table->string('suffix')->nullable();

            $table->string('email')->nullable()->unique();
            $table->string('phone')->nullable();

            $table->date('hire_date')->nullable();

            $table->string('employment_status')->default('active');

            $table->foreignId('department_id')
                ->constrained() // constrained('departments', 'id')
                ->restrictOnDelete();

            $table->foreignId('position_id')
                ->constrained() // constrained('positions', 'id')
                ->restrictOnDelete();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
