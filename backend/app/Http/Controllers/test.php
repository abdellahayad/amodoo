<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class test extends Controller
{
    public function retrive(Request $request, string $id)
    {
        dd($id);
        return "<h1> i'm a function of the controler </h1>";
    }
}
