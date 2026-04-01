<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Leerbedrijf extends Model
{
    use HasFactory;

    protected $table = 'leerbedrijven';

    protected $fillable = [
        'leerbedrijf_id',
        'naam_bedrijf',
        'locatie_bedrijf',
        'contactpersoon',
        'gebeld_op',
        'motivatiegesprek',
        'verdere_informatie',
    ];

    protected $casts = [
        'gebeld_op' => 'datetime',
        'motivatiegesprek' => 'boolean',
    ];

    public function studenten(): HasMany
    {
        return $this->hasMany(Student::class);
    }
}
