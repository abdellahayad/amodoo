<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Freinds extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'freind_id'];

    protected function freind_user(){
        return $this->belongsTo(User::class, 'freind_id', 'id');
    }
}
