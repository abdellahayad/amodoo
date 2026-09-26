<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Files;
use App\Models\ItineraryItems;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FileController extends Controller
{
    private const FILEABLES = [
        'trips' => Trip::class,
        'itinerary-items' => ItineraryItems::class,
        'users' => User::class,
    ];

    public function index(string $type, string $id)
    {
        return response()->json($this->fileable($type, $id)->files()->get());
    }

    public function store(Request $request, string $type, string $id)
    {
        $fileable = $this->fileable($type, $id);

        $validated = $request->validate([
            'file' => [
                'required',
                'file',
                'max:10240',
                'mimes:jpg,jpeg,png,webp,gif,pdf,doc,docx,xls,xlsx,ppt,pptx,txt,csv',
            ],
        ]);

        $upload = $validated['file'];

        $file = $fileable->files()->create([
            'path' => $upload->store($type, 'public'),
            'original_name' => $upload->getClientOriginalName(),
            'mime_type' => $upload->getClientMimeType(),
            'size' => $upload->getSize(),
        ]);

        return response()->json([
            'message' => 'File uploaded successfully.',
            'data' => $file,
        ], 201);
    }

    public function download(Files $file)
    {
        if (! Storage::disk('public')->exists($file->path)) {
            return response()->json(['message' => 'File not found.'], 404);
        }

        return Storage::disk('public')->download($file->path, $file->original_name);
    }


    public function destroy(Files $file)
    {
        Storage::disk('public')->delete($file->path);
        $file->delete();

        return response()->json([
            'message' => 'File deleted successfully.',
        ]);
    }

    /**
     * Resolve the owner the file hangs off, from the {type}/{id} route segments.
     */
    private function fileable(string $type, string $id): Model
    {
        return self::FILEABLES[$type]::findOrFail($id);
    }
}
