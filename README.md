# College Complaint Management System (CCMS)

Web application for colleges to collect student complaints, assign ticket references, track status, and let staff post updates students can see when they look up their ticket.

## Prerequisites

- Node.js 18+
- XAMPP (MySQL)

## 1) Database (XAMPP)

1. Start **MySQL** in XAMPP.
2. Open phpMyAdmin: `http://localhost/phpmyadmin`
3. Import **`backend/database/schema.sql`**  
   This creates database **`complaint_management_system`** with tables `users` and `complaints`.

If you already had an older database without the staff notes column, either restart the backend once (it tries to add `admin_remarks` automatically) or run:

```sql
ALTER TABLE complaints ADD COLUMN admin_remarks TEXT NULL;
```

## 2) Backend

Copy `backend/.env.example` to `backend/.env` and set:

```env
PORT=5000
JWT_SECRET=use_a_long_random_secret_in_production
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=complaint_management_system
```

```bash
cd backend
npm install
npm run dev
```

Server: `http://localhost:5000` · HTTP routes under `/api/...`

## 3) Frontend

```env
REACT_APP_API_URL=http://localhost:5000/api
```

```bash
cd frontend
npm install
npm start
```

App: `http://localhost:3000`

## Workflow (student)

1. Register and sign in.
2. Submit a complaint — the system assigns a **ticket reference** (see format below).
3. Open **Track ticket**, enter the reference, and view status plus **staff notes** when provided.

## Staff handbook (PDF-style guide)

Step-by-step instructions for resolving tickets on the website: **`docs/ADMIN_GUIDE.md`**.

## Workflow (campus staff / admin)

### Give someone the admin role

New accounts are **students** by default. To turn an existing account into campus staff (admin):

1. Open **phpMyAdmin** → select database **`complaint_management_system`** → table **`users`**.
2. Click **SQL** and run (use the real email):

```sql
UPDATE users SET role = 'admin' WHERE email = 'you@college.edu';
```

3. That user must **log out** and **log in again** so the app reloads their role.
4. They will then see **Admin** in the navigation and can open the **Admin panel**.

To remove admin access, set `role` back to `'user'` with another `UPDATE`.

### Day-to-day admin work

1. Open **Admin panel** → pick a complaint → **Manage** to set status (Pending / In progress / Resolved) and **staff notes for the student**. Students see those notes when they track the ticket.

## Page images (always visible)

Pictures live in **`frontend/public/images/`** as JPG files. The app loads them from `/images/...`, so they work **without the internet** after clone.

To change a picture: replace the file **keeping the same filename** (see list in `frontend/src/constants/visuals.js`). If a file is missing, a gray **placeholder** SVG is shown instead.

Remote sites like Unsplash may block hotlinking or fail offline—local files avoid that.

## Ticket reference format

References look like **`TKT` + nine digits** (time fragment + random number), for example: `TKT384928481`.

## HTTP routes (developer reference)

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/auth/register` | Sign up |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/profile` | Current user (needs session token) |
| PUT | `/api/auth/profile` | Update name or password |
| POST | `/api/complaints` | Submit complaint |
| GET | `/api/complaints` | List complaints (filtered for students; full list for admin) |
| GET | `/api/complaints/:id` | One complaint |
| PUT | `/api/complaints/:id` | Update (admin: status + staff notes; owner: edit own fields) |
| DELETE | `/api/complaints/:id` | Delete (admin only) |
| GET | `/api/users` | List users (admin) |
| PATCH | `/api/users/:id/role` | Change role (admin) |

Send the session token in the header: `Authorization: Bearer <token>`.

## Troubleshooting

- **Cannot connect to MySQL**: check XAMPP MySQL is running and `DB_*` in `.env` matches your setup.
- **Images not loading**: the UI loads photos from the internet (Unsplash); ensure you are online.
