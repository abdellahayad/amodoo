*This project has been created as part of the 42 curriculum by aayad, abnaji-e, mohidbel, yadib.*

# amodoo

## Description

amodoo is a collaborative trip-planning web application. It helps people discover and organize trips, invite a crew, plan an itinerary together, and stay connected before and during a trip.

Key features include:

- Account registration, login, profile editing, password recovery, and optional two-factor authentication.
- Trip discovery and trip management, with member invitations, membership roles, and a shared itinerary.
- Friend requests and friend lists, chat channels, messages, and notifications.
- Administrator pages for managing users and trips.
- Real-time event support through Laravel Reverb.

## Instructions

### Prerequisites

- Docker Engine with the Docker Compose plugin (`docker compose`).
- Make.
- OpenSSL, used by the Makefile to create a local HTTPS certificate.
- A free local TCP port `8080` (or update `APP_PORT` in the root `.env`).
- A browser. The development stack is configured to serve the app at `https://localhost:8080`.

The application containers provide PHP 8.3, Node.js 22, MySQL 8.4, and Nginx 1.27. Composer and npm dependencies are installed during their respective image builds.

### Configure and run

1. Clone the repository and change into its root directory.
2. Create a root-level `.env` file for Docker Compose, copy the .env.example . 
3. Create `backend/.env` for Laravel. This file is also ignored and is not included in a fresh clone. Copy backend/.env.example to backend/.env, then configure the required environment variables .
4. Start the stack and initialize the database:

   ```sh
   make
   ```

   This builds the containers, creates a self-signed localhost certificate when needed, starts the services, links Laravel storage, and runs migrations and seeders.

6. Open [https://localhost:8080](https://localhost:8080). Because the local certificate is self-signed, the browser may display a certificate warning.

Useful commands from the repository root:

| Command | Purpose |
| --- | --- |
| `make logs` | Follow container logs |
| `make ps` | Show service status |
| `make artisan cmd="<command>"` | Run a Laravel Artisan command in the backend container |
| `make down` | Stop the stack while preserving database data |
| `make fclean` | Remove containers, local certificates, named volumes, and locally built images; this deletes database data |

The application consists of the `frontend`, `backend`, `db`, `nginx`, `queue`, `reverb`, and `phpmyadmin` services. phpMyAdmin is exposed on `http://localhost:8081` and is bound to the local machine. The API is served under `/api`.

## Resources

- [Laravel documentation](https://laravel.com/docs)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [Laravel Reverb](https://laravel.com/docs/reverb)
- [React documentation](https://react.dev/)
- [Vite documentation](https://vite.dev/guide/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [MySQL 8.4 documentation](https://dev.mysql.com/doc/refman/8.4/en/)

### Use of AI

AI assistance was used to help prepare this README by summarizing repository configuration and implementation details, and AI assistance was used to help understand technical concepts, clarify implementation details, and support testing and debugging, with AI serving as a learning and support tool.

## Team Information

| Team member | Role(s) | Responsibilities |
| --- | --- | --- |
| yadib | Product Owner (PO), Developer | Maintains the product backlog, Makes decisions on features and priorities, validates completed work, Communicates with stakeholders (evaluators, peers). |
| aayad | Project Manager (PM) / Developer | Organizes team meetings and planning sessions, Tracks progress and deadlines, Ensures team communication, Manages risks and blockers. |
| mohidbel | Technical Lead / Architect, Developer | Write code for assigned features, Participates in code reviews, Test their implementations, and documents development work. |
| abnaji-e | Developer | Write code for assigned features, Participates in code reviews, Test their implementations, and documents development work. |

**Note:** All team members contribute to development, testing, and code reviews. Technical decisions are discussed and agreed upon by the team.

## Project Management

### Task Distribution and Meetings
- Tasks were distributed among team members according to project requirements and individual responsibilities.
- The team regularly meets at **1337 (E3)** to discuss progress, coordinate development, review completed tasks, and solve problems.
- Team members collaborate to ensure tasks are completed and project deadlines are respected.

### Project Management Tools
- **Discord:** Used to organize team communication and coordinate project activities through dedicated channels:
  - `#rules`: Team rules and guidelines.
  - `#general`: General discussions and announcements.
  - `#tasks`: Task assignments and progress updates.
  - `#problems`: Reporting technical issues and discussing solutions.
  - `#announcement`: Announce the meetings and deadlines.
- **Git and GitHub:** Used for version control, collaboration, code reviews, and managing project changes.

### Communication
- **Discord:** Main communication platform for online discussions and coordination.
- **1337 (E3):** Regular face-to-face meetings to discuss project progress and resolve technical problems.

## Technical Stack

| Area | Technology | Reason for use |
| --- | --- | --- |
| Frontend | React 19, React Router 7, Vite 8, Tailwind CSS 4 | Component-based interface, client-side navigation, and a fast development/build workflow. |
| Backend | PHP 8.3, Laravel 13, Laravel Sanctum | Laravel provides the API, authentication support, routing, validation, ORM, migrations, and application structure. |
| Database | MySQL 8.4 | Relational data and foreign-key relationships fit users, trips, memberships, and itinerary records; Compose provides a reproducible local database service. |
| Real-time | Laravel Reverb, Laravel Echo, Pusher JS | WebSocket-based broadcasting for live application events. |
| Authentication and permissions | Laravel Passport, Sanctum, Socialite, Spatie Laravel Permission, Google2FA QRCode | API authentication, social login integration, role/permission handling, and two-factor authentication support. |
| Web server and containers | Nginx 1.27, Docker Compose | Nginx routes frontend/API/WebSocket traffic; Compose starts the multi-service development environment. |
| Other frontend libraries | Axios, Radix UI, Lucide React, SweetAlert2, qrcode.react | HTTP requests, accessible UI primitives, icons, dialogs/alerts, and QR code rendering. |


## Database Schema
<p align="center">
  <img src="frontend/public/database_schema.jpg" alt="Project Screenshot" width="1500">
</p>

## Features List

| Feature | Functionality | Individual contributor(s) |
| --- | --- | --- |
| Authentication and account security | Registration, login, password recovery, optional two-factor authentication, and profile management. |  aayad |
| Trip discovery and management | Browse and manage trips, and view trips a user has joined. | all members |
| Invitations and trip membership | Invite users, manage trip members, and represent owner/member/moderator roles and membership status. | yadib & mohidbel |
| Shared itinerary | Create, update, list, and delete itinerary items for a trip. | mohidbel |
| Friends | Send friend requests and manage friend relationships. | abnaji-e & yadib |
| Chat and channels | Create/manage channels and members, and send/read messages. | abnaji-e |
| Notifications | View, create, and remove notifications. | abnaji-e |
| Administration | View dashboard data and manage users, bans, trips, and trip members. | mohidbel |
| Real-time infrastructure | Run Laravel Reverb and queue workers for broadcast/background work. | yadib |
| Oauth 2.0 | Additional authentication methods. | aayad |


## Modules

The following table presents the modules selected by the team for the ft_transcendence project, their official classification, point values, implementation responsibilities, and assigned team members.

| Module selected for evaluation | Classification | Points | Implementation | Team member(s) |
|---|---|---:|---|---|
| Frontend and Backend Frameworks | Major | 2 | React for the frontend and Laravel for the backend. | All team members |
| ORM for the Database | Minor | 1 | Laravel Eloquent ORM for database operations and relationships. | All team members |
| Real-time Features | Major | 2 | Real-time communication using WebSockets or similar technology, including connection management and message broadcasting. | yadib |
| Advanced Search | Minor | 1 | Search functionality with filters, sorting, and pagination. | yadib |
| User Interaction | Major | 2 | Chat system, user profiles, and friends system (adding, removing, and listing friends). | abnaji-e  |
| Standard User Management and Authentication | Major | 2 | User profile management, avatar uploads, default avatars, profile pages, friends functionality, and online status. | aayad |
| Remote Authentication (OAuth 2.0) | Minor | 1 | Authentication through external providers such as Google, GitHub, or 42. | aayad |
| Two-Factor Authentication (2FA) | Minor | 1 | A complete two-factor authentication system to improve account security. | aayad |
| Advanced Permissions System | Major | 2 | User CRUD operations, role management (admin, user, guest, moderator), and role-based access control. | mohidbel |
| Organization System | Major | 2 | Creating, editing, and deleting organizations, managing organization members, and controlling actions within organizations. | mohidbel |

### Team Responsibilities

**All Team Members**
- Major: Use a frontend framework (React) and a backend framework (Laravel).
- Minor: Use an ORM (Laravel Eloquent) for database operations.

**yadib**
- Major: Implement real-time features.
- Minor: Implement advanced search with filters, sorting, and pagination.

**abnaji-e**
- Major: Implement user interaction features, including chat, profiles, and friends management.

**aayad**
- Major: Implement standard user management and authentication.
- Minor: Implement OAuth 2.0 remote authentication.
- Minor: Implement a complete 2FA system.

**mohidbel**
- Major: Implement the advanced permissions system.
- Major: Implement the organization system, including organization management and membership.

### Point Summary

| Classification | Number of Modules | Points |
|---|---:|---:|
| Major | 6 | 12 |
| Minor | 4 | 4 |
| **Total** | **10** | **16** |

**Note**: In amodoo, a trip represents an organization—users organize trips, invite a crew, manage trip members and roles, and plan itineraries together.


# Individual Contributions

The project was developed collaboratively, with each team member taking responsibility for specific modules and features. Responsibilities were distributed according to the selected modules, while team members also collaborated during integration, testing, and debugging.

## 1. yadib

**Assigned modules:** Real-time Features, Advanced Search with Pagination, and Friends System.

### Contributions

- **Real-time Features:**
  - Implemented real-time communication using Laravel Reverb and Laravel Echo.
  - Developed WebSocket event broadcasting to enable real-time messaging between clients.
  - Implemented online presence indicators to display users' connection status.

- **Advanced Search:**
  - Developed backend search functionality with filtering, sorting, and pagination.
  - Implemented dynamic search requests between the React frontend and Laravel backend.

- **Friends System:**
  - Implemented friend requests, including sending, accepting, and rejecting requests, as well as friendship management.
  - Developed backend logic to prevent duplicate friendships and handle friendship relationships in both directions.
  - Integrated the friends interface with the backend API.

### Challenges and Solutions

- **WebSocket Configuration and Connection Management:** Configuring Laravel Reverb to work correctly with Laravel Echo was challenging. I had to understand how WebSockets work within Laravel, including channel routing, the differences between public, private, and presence channels, and the roles of events and listeners. I also had to ensure that real-time updates were delivered to the correct users.
  - **Solution:** Studied Laravel's broadcasting system and WebSocket architecture, configured Laravel Reverb and Laravel Echo, organized channel subscriptions, and implemented authorization checks for private channels.

- **Friendship Relationship Validation:** Preventing duplicate friendships when two users could initiate requests toward each other.
  - **Solution:** Implemented database queries that check friendship records in both directions before creating a new relationship.

- **Advanced Search Performance:** Combining multiple filters, sorting options, and pagination while keeping search results consistent.
  - **Solution:** Used Laravel Eloquent query building to apply filters and sorting on the backend before retrieving paginated results.

## 2. abnaji-e

**Assigned module:** User Interaction

### Contributions

- **Chat System:**
  - Developed the chat interface using React and integrated it with the Laravel backend API
  - Developed user-to-user and group chat functionality, allowing users to communicate through private conversations and trip channels.
  - Implemented message display, chat switching, and dynamic chat metadata.
  - Integrated user profile information and avatars into the chat interface.

- **Alerts and Notifications:**
  - Implemented the notification system to inform users about important activities within the application.
  - Integrated Laravel notifications by using observers.
  - Developed the frontend notification interface, including notification display and deletion.

- **Trip Landing Page and Start Trip:**
  - Developed the trip landing page to display trip information and provide users with access to available trip-related features.
  - Implemented the Start Trip interface, allowing users to create trips by providing the required information.
  - Integrated frontend components with backend APIs to handle trip creation and related data.

- **User Interface and Navigation:**
  - Developed the application sidebar to provide navigation between the main application sections.
  - Implemented a responsive mobile navigation bar to improve usability on smaller screens.
  - Developed responsive layouts to ensure a consistent user experience across desktop and mobile devices.

### Challenges and Solutions

- **Chat State and Interface Synchronization:** Managing chat state when switching between private conversations and group channels was challenging, especially when updating messages, user information, and chat metadata.
  - **Solution:** Organized React state management and updated the chat components to synchronize the selected conversation, its messages, and its metadata.

- **Notification Management:** Ensuring notifications were correctly associated with their recipients and displayed in the frontend.
  - **Solution:** Integrated Laravel observers and backend notification logic with the React interface

- **Responsive Navigation:** Maintaining a consistent navigation experience across desktop and mobile screens while adapting the sidebar and navigation components to different screen sizes.
  - **Solution:** Implemented responsive React layouts with separate desktop sidebar and mobile navigation components.


## 3. Aayad

**Assigned modules:** Standard User Management, OAuth 2.0, and Two-Factor Authentication.

### Contributions

#### Standard User Management
- Implemented user registration, login, and logout using Laravel authentication.
- Developed profile management features, including viewing and updating user information and changing passwords.
- Implemented server-side validation and secure password hashing.
- Integrated the user management interface in React with the Laravel backend API.

#### OAuth 2.0
- Implemented third-party authentication using Laravel Socialite (e.g., Google/GitHub).
- Handled the OAuth redirect and callback flow, and retrieved user profile data from the provider.
- Developed backend logic to create new accounts or link social accounts to existing users by email.

#### Two-Factor Authentication
- Implemented TOTP-based two-factor authentication compatible with authenticator apps such as Google Authenticator.
- Developed the setup process, including secret key generation, QR code display, and code verification.
- Implemented the ability to enable or disable 2FA from user settings.
- Integrated the 2FA verification step into the login flow.


### Challenges and solutions

  - **Integrating 2FA into the Login Flow:** Making sure the second factor could not be bypassed, including when users log in through OAuth.
    - **Solution:** Added an intermediate verification step after the first login and only granted full access once the 2FA code was validated.

  - **Password Reset for OAuth Users:** Users who sign up with Google have no local password, so the forgot password and reset password features do not apply to them and could cause errors or confusion.
    - **Solution:** Detected accounts created through Google and prevented them from using the forgot and reset password flows.

## 4. mohidbel

**Assigned modules:** Advanced Permissions System and Organization System.

### Contributions

- **Advanced Permissions System:**
  - Implemented role-based access control using Spatie Laravel Permission.
  - Developed user management functionality, including creating, editing, deleting, and managing users.
  - Implemented role management for Admin, Moderator, User roles.
  - Developed backend authorization using Laravel Policies, Gates, and middleware to restrict access based on user roles and permissions.
  - Created administration pages for managing users, trips, and trip members.
  - Implemented user banning and unbanning functionality with configurable ban durations.

- **Organization System:**
  - Designed and implemented organization management functionality.
  - Developed organization creation, editing, and deletion.
  - Implemented organization membership management.
  - Added role-based access control for organization members.
  - Integrated the organization system with the Laravel backend and React frontend.

### Challenges and Solutions

- **Role and Permission Management:** Managing multiple roles and ensuring that each role has the correct access rights was challenging.
  - **Solution:** Used Spatie Laravel Permission to organize roles and permissions, combined with Laravel Policies, Gates, and middleware to enforce authorization rules.

- **Authorization and Access Control:** Preventing unauthorized users from accessing administrative features and modifying resources.
  - **Solution:** Implemented backend authorization checks and protected API routes to ensure that only users with the appropriate permissions can perform specific actions.

- **Organization Membership Management:** Managing organization members and controlling which actions they can perform.
  - **Solution:** Implemented membership relationships and role-based authorization to control access to organization resources.

- **Frontend and Backend Integration:** Synchronizing role management and administrative actions between React and Laravel.
  - **Solution:** Integrated React administration pages with Laravel APIs and handled API responses and validation errors to maintain consistent user management.