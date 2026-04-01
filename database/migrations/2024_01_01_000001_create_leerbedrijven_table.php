<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leerbedrijven', function (Blueprint $table) {
            $table->id();
            $table->string('leerbedrijf_id')->unique();
            $table->string('naam_bedrijf');
            $table->string('locatie_bedrijf');
            $table->string('contactpersoon');
            $table->dateTime('gebeld_op')->nullable();
            $table->boolean('motivatiegesprek')->default(false);
            $table->text('verdere_informatie')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leerbedrijven');
    }
};
