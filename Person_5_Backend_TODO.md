# Person 5 — Backend TODO
## Scope: Advanced Permissions System + trips System

This TODO covers ONLY the backend requirements from the project brief.

---

# 1. ADVANCED PERMISSIONS SYSTEM

## User CRUD
- [X] List users
- [X] View one user
- [X] Create user
- [X] Update user
- [X] Delete user
- [X] Validate user data
- [x] Protect all user-management endpoints

## Roles
- [x] Define roles: admin, user, guest, moderator, etc.
- [x] Decide where roles are stored
- [x] Assign roles
- [x] Update roles
- [x] Validate roles
- [x] Prevent unauthorized role changes

## Authorization
- [x] Define what each role can do
- [x] Implement middleware and/or Laravel Policies
- [x] Protect user CRUD actions
- [x] Protect role management
- [x] Return 403 for unauthorized actions
- [ ] Test every protected action with different roles

## Different actions by role
- [x] Define permissions for admin
- [x] Define permissions for moderator
- [x] Define permissions for user
- [x] Define permissions for guest
- [x] Restrict backend actions according to role
- [x] Return only data the user is authorized to see

> Exact permissions for each role should be agreed on by the team.

---

# 2. trips SYSTEM

## Database
- [ ] Create `trips` table
- [ ] Create trips membership/pivot table
- [ ] Create `trips` model
- [ ] Define User ↔ trips relationships
- [ ] Add foreign keys
- [ ] Add unique constraints to prevent duplicate memberships
- [ ] Decide cascade/restrict behavior

## trips CRUD
- [ ] Create trips
- [ ] Read/view trips
- [ ] Update trips
- [ ] Delete trips
- [ ] Validate trips data
- [ ] Protect trips actions with authorization

Required minimum:
- [ ] Create
- [ ] Read
- [ ] Update

The brief also explicitly requires delete.

## trips membership
- [ ] Add users to trips
- [ ] Remove users from trips
- [ ] Check that user exists
- [ ] Check that trips exists
- [ ] Prevent duplicate membership
- [ ] Protect add/remove actions

## Actions inside an trips
- [ ] Define trips-level roles
- [ ] Define trips-level permissions
- [ ] Define who can create trips resources/actions
- [ ] Define who can read trips data
- [ ] Define who can update trips data
- [ ] Implement trips-level authorization
- [ ] Prevent unauthorized users from accessing trips data
- [ ] Return 403 for unauthorized actions

---

# 3. LARAVEL BACKEND IMPLEMENTATION

## Models
- [ ] Update `User`
- [ ] Create `trips`
- [ ] Create membership model/pivot if needed

## Migrations
- [ ] `trips`
- [ ] trips membership/pivot
- [ ] Any required `users` changes
- [ ] Foreign keys
- [ ] Unique constraints

## Controllers
- [ ] UserController
- [ ] Role management endpoints/controller if needed
- [ ] tripsController
- [ ] trips membership endpoints

## Validation
- [ ] User creation validation
- [ ] User update validation
- [ ] Role validation
- [ ] trips creation validation
- [ ] trips update validation
- [ ] Add-member validation
- [ ] Remove-member validation

## Authorization
- [ ] Role middleware and/or Policies
- [ ] User CRUD authorization
- [ ] Role-management authorization
- [ ] trips CRUD authorization
- [ ] Membership authorization
- [ ] trips-specific authorization

## API routes
- [ ] User CRUD routes
- [ ] Role routes
- [ ] trips CRUD routes
- [ ] Membership routes
- [ ] trips-specific action routes

---

# 4. TESTING

## Users and roles
- [x] Authorized admin can manage users
- [x] Unauthorized roles cannot perform admin actions
- [x] Unauthorized users cannot change roles
- [x] Invalid roles are rejected
- [x] Unauthorized deletion is rejected

## trips
- [ ] Authorized user can create trips
- [ ] Authorized user can read trips
- [ ] Authorized user can update trips
- [ ] Authorized user can delete trips
- [ ] Authorized user can add members
- [ ] Authorized user can remove members
- [ ] Unauthorized users cannot manage membership
- [ ] Unauthorized trips actions are rejected
- [ ] Duplicate membership is rejected

---

# 5. RECOMMENDED IMPLEMENTATION ORDER

## Phase 1 — Existing authentication
- [x] Understand the existing `User` model
- [x] Understand how authentication works in the team's project
- [x] Do not rebuild authentication if another teammate owns it

## Phase 2 — Advanced permissions
- [x] User CRUD
- [x] Roles
- [x] Middleware / Policies
- [x] Role-based actions
- [x] Tests

## Phase 3 — trips
- [ ] trips migration
- [ ] trips model
- [ ] trips CRUD
- [ ] Membership relationship
- [ ] Add/remove members
- [ ] trips-level roles/permissions
- [ ] trips-specific authorization
- [ ] Tests

## Phase 4 — Integration
- [ ] Check compatibility with the team's backend
- [ ] Document API routes
- [ ] Document roles and permissions
- [ ] Test backend authorization with frontend requests

---

# DEFINITION OF DONE

## Advanced Permissions
- [ ] Users can be viewed, created, edited, and deleted through protected backend endpoints
- [ ] Roles are defined and managed safely
- [ ] Backend authorization controls actions based on role/permission
- [ ] Different roles have different allowed actions/data
- [ ] Unauthorized actions are rejected

## trips System
- [ ] trips can be created, read, updated, and deleted
- [ ] Users can be added to trips
- [ ] Users can be removed from trips
- [ ] Membership is validated and protected
- [ ] trips-specific permissions/actions work
- [ ] Minimum Create/Read/Update functionality is implemented
- [ ] Authorization and membership are tested
