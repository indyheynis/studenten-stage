<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'naam',
        'email',
        'leerbedrijf_id',
        'status',
    ];

    public function leerbedrijf(): BelongsTo
    {
        return $this->belongsTo(Leerbedrijf::class);
    }
}
