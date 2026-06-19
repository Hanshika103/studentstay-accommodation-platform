# StudentStay Accommodation Platform

StudentStay is a complete, full-stack responsive student housing discoverability portal. It allows students to find, filter, and shortlist PG (Paying Guest) rooms and hostels across major academic hubs in India (such as Bangalore, Delhi, Mumbai, and Pune).

Featuring real-time dynamic filtering, password-secured registration and login, a multi-image gallery carousel, a simulated location map, and an instantaneous shortlist board, the application is built on a decoupled architecture using a **React.js + Bootstrap 5** client-side interface communicating with a server-side **PHP REST API** and a **MySQL** relational database.

## 🚀 Live Demo

You can view the deployed website here:

🔗 https://studentstay-accommodation-platform.vercel.app/

---

## Features List

### 🔒 1. User Authentication
* **Registration / Signup**: Form validations for email, password, and mobile number. Auto-login on success.
* **Authentication / Login**: Validate user inputs against database records.
* **Secured Password Storage**: Passwords are secure-hashed using `bcrypt` (via PHP's `password_hash()` API).
* **Profile Lookup**: Automatically verify current active session cookies and retrieve profile details on app reload.
* **Session Destruction / Logout**: Clear server-side session contexts and invalidate cookies.

### 🏠 2. Dynamic Search & Listings
* **Hero Search Panel**: Direct search controls (city select & sharing filters) on the landing page that route straight to the browse list.
* **Filter sidebar panel**: Refine listings on the fly:
  * Input keyword search (matches name, description, city).
  * City location dropdown select.
  * Budget slider (monthly rent range between ₹5,000 and ₹25,000).
  * Sharing type filter (Boys, Girls, Unisex).
* **Asynchronous AJAX Updates**: Dynamically fetches and updates listings using `fetch` triggers without refreshing the web page.

### ℹ️ 3. Accommodation Inspector (Details View)
* **Gallery Carousel**: Interactive thumbnails that change the large main display on hover/click.
* **Amenities Badges**: Custom icon indicators based on room specs (e.g. Wi-Fi, AC, Attached Washroom, Gym, Security, Meals).
* **Simulated Interactive Map**: Modern custom CSS simulated layout representing a live location map with pulsing pin indicator.
* **Owner Contact Panel**: Direct access to owner/manager phone numbers and email details.
* **Real-time Interest Tracking**: Tracks the total count of students interested in the PG.
* **Interest Switch**: Clicking "I am Interested" toggles the user's connection status asynchronously.

### ❤️ 4. My Shortlist Dashboard
* View all shortlisted PGs in one dashboard.
* Instantly toggle interest off to remove cards from the dashboard in real-time.

---

## Tech Stack Used

* **Frontend**: React.js (Vite compiler), JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, HTML5, CSS3.
* **Backend**: PHP REST API (Object-oriented PDO database connection, dynamic CORS configuration, JSON output formatting).
* **Database**: MySQL Server (foreign constraints on delete cascade, custom indexes).

---

## Project Structure

```text
student-stay/
│
├── database.sql                  # MySQL database initialization script
├── .gitignore                    # GitHub global ignore configurations
├── README.md                     # Setup instructions and documentation
│
├── backend/                      # PHP REST API Backend
│   ├── .env                      # Local environment database password configuration (Gitignored)
│   ├── .env.example              # Template config for external users
│   ├── config/
│   │   └── db.php                # PDO connection & env variable loader
│   └── api/
│       ├── auth.php              # Auth endpoints (login, register, logout, profile)
│       ├── properties.php        # Properties query & filtering endpoints
│       └── interest.php          # Shortlist mapping endpoints
│
└── frontend/                     # React.js Vite Frontend
    ├── package.json              # Project dependencies
    ├── index.html                # HTML entry point with fonts & SEO
    ├── vite.config.js            # Vite configurations
    └── src/
        ├── main.jsx              # React app mount
        ├── index.css             # Gradient theme design system styles
        ├── App.jsx               # Main state router & page orchestrator
        └── components/           # Reusable UI Components
            ├── Navbar.jsx        # Navigation bar
            ├── Footer.jsx        # Footer layout
            ├── PropertyCard.jsx  # Grid cards for PGs
            ├── FilterPanel.jsx   # Sidebar filters panel
            ├── LoginForm.jsx     # Login form card
            ├── SignupForm.jsx    # Signup form card
            ├── PropertyDetails.jsx # Detailed room inspector
            └── ShortlistComponent.jsx # User shortlist gallery
```

---

## Screenshots

*(Place screenshot images in this section once uploaded)*

| Home Landing Page | Properties Listing Grid |
|---|---|
| ![Home Page Placeholder](https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80) | ![Listing Page Placeholder](https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80) |

| Detailed PG Information | User Shortlist Board |
|---|---|
| ![Details Page Placeholder](https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80) | ![Shortlist Page Placeholder](https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80) |

---

## Installation & Setup Steps

### 1. Database Setup
1. Open your MySQL client (e.g. phpMyAdmin, Command Line, or Workbench).
2. Run the `database.sql` script located in the root of the project to create the `studentstay_db` database, structure the tables, and seed them with sample properties:
   ```bash
   mysql -u root -p1111@Han1111 < database.sql
   ```

### 2. Backend PHP Configuration
1. Navigate to the `backend` folder.
2. Copy the `.env.example` file to `.env`:
   ```bash
   copy .env.example .env
   ```
3. Open `.env` and fill in your local MySQL password:
   ```env
   DB_HOST=127.0.0.1
   DB_NAME=studentstay_db
   DB_USER=root
   DB_PASS=your_mysql_password_here
   ```
4. Start PHP's built-in development server pointing to this folder to serve the API on port `8000`:
   ```bash
   php -S localhost:8000
   ```

### 3. Frontend React Setup
1. Navigate to the `frontend` folder.
2. Install node dependencies:
   ```bash
   npm install
   ```
3. Launch the Vite server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## API Overview

All API endpoints handle dynamic pre-flight CORS requests, output clean JSON headers, and communicate using HTTP request actions.

| Endpoint | Method | Action | Input Body / Query Parameters |
|---|---|---|---|
| `/api/auth.php?action=register` | `POST` | Registers a new student account | `{ "name", "email", "password", "phone" }` |
| `/api/auth.php?action=login` | `POST` | Authenticates user & sets session | `{ "email", "password" }` |
| `/api/auth.php?action=profile` | `GET` | Validates session & returns user details | None (reads PHP session cookie) |
| `/api/auth.php?action=logout` | `POST` | Invalidate cookie & close session | None |
| `/api/properties.php` | `GET` | Fetch all active PG listings with filters | `?city=Pune&gender=Girls&max_budget=15000&search=stanza` |
| `/api/properties.php?id=X` | `GET` | Fetch details of a single property ID | None |
| `/api/interest.php` | `POST` | Add/remove interest (Toggle shortlist) | `{ "property_id" }` |
| `/api/interest.php` | `GET` | Fetch current user's shortlisted PGs | None |

---

## Future Improvements

1. **Integrated Payment Gateway**: Allow booking rooms and submitting security deposits directly through Razorpay or Paytm.
2. **Google Maps API**: Move from a simulated map to interactive mapping showing distances to nearby colleges.
3. **Owner Portal**: Multi-tenant support with an admin/owner dashboard to publish, edit, and inspect property vacancies.
4. **Document Verification**: OCR-based college ID upload to check student authenticity before booking.
5. **Real-time Chat**: In-app messenger for direct communication between students and landlords.
