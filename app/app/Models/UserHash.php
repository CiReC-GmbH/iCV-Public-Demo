<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Represents the hash associated with a user.
 *
 * This model does not use automatic timestamping.
 * The `hash` attribute is fillable, allowing mass assignment.
 * Defines a relationship indicating that the hash belongs to a user.
 */
class UserHash extends Model
{
    public $timestamps = false;

    protected $fillable = ['hash'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
