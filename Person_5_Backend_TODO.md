# Person 5 — Backend TODO
## Scope: Advanced Permissions System + Organization System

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
- [ ] Update roles
- [ ] Validate roles
- [ ] Prevent unauthorized role changes

## Authorization
- [x] Define what each role can do
- [x] Implement middleware and/or Laravel Policies
- [x] Protect user CRUD actions
- [ ] Protect role management
- [x] Return 403 for unauthorized actions
- [ ] Test every protected action with different roles

## Different actions by role
- [ ] Define permissions for admin
- [ ] Define permissions for moderator
- [ ] Define permissions for user
- [ ] Define permissions for guest
- [ ] Restrict backend actions according to role
- [ ] Return only data the user is authorized to see

> Exact permissions for each role should be agreed on by the team.

---

# 2. ORGANIZATION SYSTEM

## Database
- [ ] Create `organizations` table
- [ ] Create organization membership/pivot table
- [ ] Create `Organization` model
- [ ] Define User ↔ Organization relationships
- [ ] Add foreign keys
- [ ] Add unique constraints to prevent duplicate memberships
- [ ] Decide cascade/restrict behavior

## Organization CRUD
- [ ] Create organization
- [ ] Read/view organization
- [ ] Update organization
- [ ] Delete organization
- [ ] Validate organization data
- [ ] Protect organization actions with authorization

Required minimum:
- [ ] Create
- [ ] Read
- [ ] Update

The brief also explicitly requires delete.

## Organization membership
- [ ] Add users to organizations
- [ ] Remove users from organizations
- [ ] Check that user exists
- [ ] Check that organization exists
- [ ] Prevent duplicate membership
- [ ] Protect add/remove actions

## Actions inside an organization
- [ ] Define organization-level roles
- [ ] Define organization-level permissions
- [ ] Define who can create organization resources/actions
- [ ] Define who can read organization data
- [ ] Define who can update organization data
- [ ] Implement organization-level authorization
- [ ] Prevent unauthorized users from accessing organization data
- [ ] Return 403 for unauthorized actions

---

# 3. LARAVEL BACKEND IMPLEMENTATION

## Models
- [ ] Update `User`
- [ ] Create `Organization`
- [ ] Create membership model/pivot if needed

## Migrations
- [ ] `organizations`
- [ ] organization membership/pivot
- [ ] Any required `users` changes
- [ ] Foreign keys
- [ ] Unique constraints

## Controllers
- [ ] UserController
- [ ] Role management endpoints/controller if needed
- [ ] OrganizationController
- [ ] Organization membership endpoints

## Validation
- [ ] User creation validation
- [ ] User update validation
- [ ] Role validation
- [ ] Organization creation validation
- [ ] Organization update validation
- [ ] Add-member validation
- [ ] Remove-member validation

## Authorization
- [ ] Role middleware and/or Policies
- [ ] User CRUD authorization
- [ ] Role-management authorization
- [ ] Organization CRUD authorization
- [ ] Membership authorization
- [ ] Organization-specific authorization

## API routes
- [ ] User CRUD routes
- [ ] Role routes
- [ ] Organization CRUD routes
- [ ] Membership routes
- [ ] Organization-specific action routes

---

# 4. TESTING

## Users and roles
- [ ] Authorized admin can manage users
- [ ] Unauthorized roles cannot perform admin actions
- [ ] Unauthorized users cannot change roles
- [ ] Invalid roles are rejected
- [ ] Unauthorized deletion is rejected

## Organizations
- [ ] Authorized user can create organization
- [ ] Authorized user can read organization
- [ ] Authorized user can update organization
- [ ] Authorized user can delete organization
- [ ] Authorized user can add members
- [ ] Authorized user can remove members
- [ ] Unauthorized users cannot manage membership
- [ ] Unauthorized organization actions are rejected
- [ ] Duplicate membership is rejected

---

# 5. RECOMMENDED IMPLEMENTATION ORDER

## Phase 1 — Existing authentication
- [x] Understand the existing `User` model
- [x] Understand how authentication works in the team's project
- [x] Do not rebuild authentication if another teammate owns it

## Phase 2 — Advanced permissions
- [ ] User CRUD
- [ ] Roles
- [ ] Middleware / Policies
- [ ] Role-based actions
- [ ] Tests

## Phase 3 — Organizations
- [ ] Organizations migration
- [ ] Organization model
- [ ] Organization CRUD
- [ ] Membership relationship
- [ ] Add/remove members
- [ ] Organization-level roles/permissions
- [ ] Organization-specific authorization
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

## Organization System
- [ ] Organizations can be created, read, updated, and deleted
- [ ] Users can be added to organizations
- [ ] Users can be removed from organizations
- [ ] Membership is validated and protected
- [ ] Organization-specific permissions/actions work
- [ ] Minimum Create/Read/Update functionality is implemented
- [ ] Authorization and membership are tested
