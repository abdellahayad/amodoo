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
3. Create `backend/.env` for Laravel. This file is also ignored and is not included in a fresh clone. Set the application values (`APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`, `APP_URL`), database values matching the root `.env` (with `DB_HOST=db`), and the session, cache, queue, and broadcasting settings required by the app. Set the Reverb application credentials to match the Reverb service in `docker-compose.yml`. After the containers start, generate an application key with `make artisan cmd="key:generate"` if you did not set `APP_KEY` beforehand.
4. Configure Vite's Reverb connection in `frontend/.env.local`: set `VITE_API_URL=/api`, `VITE_REVERB_HOST=localhost`, `VITE_REVERB_PORT` to the HTTPS `APP_PORT` (default `8080`), and `VITE_REVERB_APP_KEY` to the same key used by the Reverb service. These values are used by the browser to connect through Nginx.
5. Start the stack and initialize the database:

   ```sh
   make run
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

AI assistance was used to help prepare this README by summarizing repository configuration and implementation details. The project code, individual AI-assisted tasks, and the parts of the implementation reviewed or written with AI assistance should be confirmed by the team and documented here accurately before submission. Do not claim AI was or was not used for code based on this README draft alone.

## Team Information

The repository identifies the four team members but does not document individual role assignments. Confirm each person's actual roles and responsibilities before evaluation.

| Team member | Role(s) | Responsibilities |
| --- | --- | --- |
| aayad | To be confirmed | Add assigned role(s), such as PO, PM, Tech Lead, or Developer, and a brief description of actual responsibilities. |
| abnaji-e | To be confirmed | Add assigned role(s), such as PO, PM, Tech Lead, or Developer, and a brief description of actual responsibilities. |
| mohidbel | To be confirmed | Add assigned role(s), such as PO, PM, Tech Lead, or Developer, and a brief description of actual responsibilities. |
| yadib | To be confirmed | Add assigned role(s), such as PO, PM, Tech Lead, or Developer, and a brief description of actual responsibilities. |

## Project Management

- **Version control:** Git is used in this repository.
- **Task distribution and meetings:** The repository does not record how tasks were divided or what meeting cadence the team used. Add the actual workflow here.
- **Planning tools:** Not identifiable from the checked-in project files. Name the issue tracker or planning board used, if any.
- **Communication:** Not identifiable from the checked-in project files. Add the team's actual communication channels.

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

These are the major technologies declared in the project manifests and Compose configuration. The database choice rationale describes the schema and local setup; confirm any additional team-specific decision criteria before submission.

## Database Schema

The database is relational. The main relationships are:

```mermaid
erDiagram
	USERS ||--o{ TRIPS : owns
	USERS ||--o{ TRIP_MEMBERS : joins
	TRIPS ||--o{ TRIP_MEMBERS : has
	TRIPS ||--o{ ITINERARY_ITEMS : contains
	USERS ||--o{ FRIENDS : connects
	USERS ||--o{ FRIENDS_REQUESTS : sends_or_receives
	TRIPS ||--o| CHANNELS : has
	USERS ||--o{ CHANNEL_MEMBERS : joins
	CHANNELS ||--o{ CHANNEL_MEMBERS : includes
	CHANNELS ||--o{ MESSAGES : contains
	USERS ||--o{ MESSAGES : sends
	USERS ||--o{ NOTIFICATIONS : receives
```

Core tables and representative fields (types use Laravel migration terminology):

| Table | Key fields and relationships |
| --- | --- |
| `users` | `id` (primary key), `name` and `email` (strings; email is unique), `password` (string), timestamps. Later migrations add profile, OAuth, two-factor, and ban fields. |
| `trips` | `id`, `title`, `destination`, `visibility`, `stat`, and `cover` (strings), `crew` and `day_number` (integers), optional `start_date` and `end_date` (dates), `owner_id` (foreign key to `users`). |
| `trip_members` | `trip_id` and `user_id` (foreign keys), `role` and `status` (enums); unique pair per trip and user. |
| `itinerary_items` | `trip_id` (foreign key), `day_number` (integer), `location_name` and `detail` (strings), optional `start_time` (time). |
| `friends`, `friends_requests` | User references for friend relationships and pending requests; `friends` has `user_id` and `friend_id` foreign keys to `users`. |
| `channels`, `channel_members`, `messages` | Trip-linked channels, user/channel memberships, and channel messages. `channels.trip_id` is unique; memberships and messages link users to conversations. |
| `notifications` | User-facing notification records associated with users. |
| Supporting tables | Laravel authentication/session, password reset, job/queue, cache, personal access token, and role/permission tables. |

The relationships shown are derived from migrations and models. Consult `backend/database/migrations/` for the complete field definitions and indexes.

## Features List

| Feature | Functionality | Individual contributor(s) |
| --- | --- | --- |
| Authentication and account security | Registration, login, password recovery, optional two-factor authentication, and profile management. | Team attribution to be confirmed. |
| Trip discovery and management | Browse and manage trips, and view trips a user has joined. | Team attribution to be confirmed. |
| Invitations and trip membership | Invite users, manage trip members, and represent owner/member/moderator roles and membership status. | Team attribution to be confirmed. |
| Shared itinerary | Create, update, list, and delete itinerary items for a trip. | Team attribution to be confirmed. |
| Friends | Send friend requests and manage friend relationships. | Team attribution to be confirmed. |
| Chat and channels | Create/manage channels and members, and send/read messages. | Team attribution to be confirmed. |
| Notifications | View, create, and remove notifications. | Team attribution to be confirmed. |
| Administration | View dashboard data and manage users, bans, trips, and trip members. | Team attribution to be confirmed. |
| Real-time infrastructure | Run Laravel Reverb and queue workers for broadcast/background work. | Team attribution to be confirmed. |

This list reflects routes and components present in the repository; confirm which features are complete and replace the contributor notes with verified ownership.

## Modules

The repository does not include the team's selected ft_transcendence module list or the official Major/Minor classification. The implementation areas below are visible in the code, but they must not be treated as the team's confirmed module selections or point total.

| Module selected for evaluation | Classification | Points | Implementation | Team member(s) |
| --- | --- | ---: | --- | --- |
| Add each officially selected module | Major or Minor | 2 or 1 | Describe the actual implementation and evidence in this repository. | Confirm owner(s). |

**Confirmed module point total:** pending the team's official module selection. Use 2 points per Major module and 1 point per Minor module, as required by the evaluation brief.

## Individual Contributions

Individual contributions, feature ownership, and challenges are not recorded in the source tree. Complete this section with the team's verified account; the entries below intentionally avoid assigning unverified work.

| Team member | Specific contributions and components | Challenge and resolution |
| --- | --- | --- |
| yadib | PO, devlopper | To be completed by the team. |
| aayad | PM , devlopper. | To be completed by the team. |
| mohidbel | TC, devlopper. | To be completed by the team. |
| abnaji-e | devlopper. | To be completed by the team. |

## License

