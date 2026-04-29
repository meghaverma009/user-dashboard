# UserHub — User Management Dashboard

A full-featured User Management Dashboard built with React + Vite.

## 📸 Features

- **View Users** — Table with avatars, names, emails, phone, company, role
- **Search** — Real-time search by name/email via DummyJSON API
- **Filter** — Filter by Role (admin/moderator/user) and Gender
- **Sort** — Sort by Name (A–Z / Z–A) and Age (Low–High / High–Low)
- **Pagination** — 10 users per page with page controls
- **Add User** — Create new user with full form validation
- **Edit User** — Pre-filled modal form to update user details
- **Delete User** — Confirmation dialog before removal
- **User Detail Page** — Full profile view with all user sections
- **Dark / Light Mode** — Toggle with persistence
- **Toast Notifications** — Success/error feedback
- **Skeleton Loaders** — Loading state animations
- **Responsive** — Works on mobile, tablet, and desktop

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd user-management-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Avatar.jsx          # Avatar with fallback initials
│   ├── Badge.jsx           # Role/gender badges
│   ├── ConfirmModal.jsx    # Delete confirmation dialog
│   ├── Header.jsx          # Sticky header with theme toggle
│   ├── Pagination.jsx      # Page controls
│   ├── SkeletonRows.jsx    # Loading skeleton
│   └── UserFormModal.jsx   # Create/Edit form modal
├── context/
│   ├── ThemeContext.jsx    # Dark/light mode state
│   └── ToastContext.jsx    # Toast notification system
├── hooks/
│   └── useUsers.js         # User list data + filtering logic
├── pages/
│   ├── UsersPage.jsx       # Main users table page
│   └── UserDetailPage.jsx  # Individual user profile
├── styles/
│   └── global.css          # All styles (no UI library)
├── utils/
│   └── api.js              # DummyJSON API calls
├── App.jsx                 # Root + routing
└── main.jsx               # Entry point
```

## 🔌 API

Uses [DummyJSON](https://dummyjson.com/docs/users):

| Method | Endpoint | Usage |
|--------|----------|-------|
| GET | `/users?limit=100` | Load all users |
| GET | `/users/search?q=...` | Search users |
| GET | `/users/:id` | User details |
| POST | `/users/add` | Create user |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

> **Note:** DummyJSON is a mock API — create/update/delete operations return fake responses and don't persist data. The app handles this with local state updates.

## 🛠 Tech Stack

- **React 18** with hooks
- **React Router v6** for navigation
- **Vite** for bundling
- **Plain CSS** (no UI library)
- **DummyJSON** public API
- **Google Fonts** (Syne + DM Sans)
