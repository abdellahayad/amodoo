<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateRolePermissionsRequest;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    // GET /api/admin/roles
    public function index()
    {
        $this->authorize('viewAny', Role::class);

        $roles = Role::with('permissions')->get();

        return response()->json($roles);
    }

    // GET /api/admin/roles/{role}
    public function show(Role $role)
    {
        $this->authorize('view', $role);

        return response()->json($role->load('permissions'));
    }

    // PUT /api/admin/roles/{role}/permissions
    public function updatePermissions(UpdateRolePermissionsRequest $request, Role $role)
    {
        $this->authorize('update', $role);

        $validated = $request->validated();

        $role->syncPermissions($validated['permissions']);

        return response()->json($role->load('permissions'));
    }
}