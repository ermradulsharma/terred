# Terred - E-Commerce Monorepo

**Terred** is a modern, full-stack e-commerce application built as a monorepo using [Turborepo](https://turbo.build/repo). It features a high-performance Next.js frontend and a robust NestJS backend API.

---

## 📂 Project Structure

The project is organized efficiently using a monorepo structure:

```
├── apps
│   ├── app                # Frontend Application (Next.js 14)
│   └── backend            # Backend API (NestJS 10)
├── packages
│   ├── ui                 # Shared React UI Component Library
│   ├── eslint-config      # Shared ESLint configurations
│   └── typescript-config  # Shared TypeScript configurations
└── package.json           # Root configuration & scripts
```

---

## ✨ Key Features

- **Storefront**: Dynamic product browsing, category filtering, and product details.
- **Admin Dashboard**: Manage products, categories, and view admin records.
- **Authentication**: Secure user and admin authentication using JWT and Cookies.
- **State Management**: Scalable state handling with Redux Toolkit and React Query.
- **Media Management**: Image uploads and serving via Cloudinary.
- **Documentation**: Auto-generated API documentation via Swagger.

---

## 🛠 Tech Stack

### Frontend (`apps/app`)

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/), [Ant Design](https://ant.design/)
- **state Management**:
  - [Redux Toolkit](https://redux-toolkit.js.org/) (Global UI State)
  - [React Query (TanStack)](https://tanstack.com/query/latest) (Server State)
- **Form Handling**: [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Utilities**: Framer Motion (Animations), Swiper (Carousels), React Toastify (Notifications)

### Backend (`apps/backend`)

- **Framework**: [NestJS 10](https://nestjs.com/)
- **Language**: TypeScript
- **Database**: PostgreSQL (via Prisma ORM)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Validation**: Class Validator, Class Transformer
- **Authentication**: JWT (JSON Web Tokens), Bcrypt
- **File Storage**: Cloudinary (via Multer)
- **Email**: Nodemailer
- **Documentation**: Swagger UI

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v20 or higher.
  - _Note: Node.js v25+ is supported via an included polyfill for `SlowBuffer`._
- **Yarn**: `v1.22.19` (Preferred package manager)
- **PostgreSQL**: Local instance or cloud database URL.

### Installation

1.  **Clone the repository**:

    ```bash
    git clone <repository-url>
    cd Terred-Mujtaba--main
    ```

2.  **Install dependencies**:
    Run `npm install` (or `yarn install`) at the root. This installs dependencies for the entire workspace.
    ```bash
    npm install
    ```

### Environment Setup

Create `.env` files in the respective application directories:

#### 1. Frontend (`apps/app/.env`)

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3300
```

#### 2. Backend (`apps/backend/.env`)

Create a `.env` file in `apps/backend` with the following keys (adjust values as needed):

```env
PORT=3300
DATABASE_URL="postgresql://user:password@localhost:5432/terred_db?schema=public"

# Auth
JWT_SECRET=your_secret_key
JWT_EXPIRATION=1d

# Cloudinary (Image Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin/Email
SUPER_ADMIN_TOKEN=...
EMAIL_USER=...
EMAIL_PASS=...
```

---

## 🏃 Running the Project

To start the development server for **both** applications concurrently:

```bash
npm run dev
```

This command will start:

- **Frontend**: [http://localhost:3000](http://localhost:3000)
  - _Note: If port 3000 is busy, it may fallback to 3001, 3002, etc. Check the terminal._
- **Backend**: [http://localhost:3300/api](http://localhost:3300/api)

---

## 📖 API Documentation

The backend includes auto-generated Swagger documentation.
Once the backend is running, visit:

👉 **[http://localhost:3300/docs](http://localhost:3300/docs)**

---

## 📦 Building for Production

To build the project:

```bash
npm run build
```

This ensures a clean build of both the frontend and backend.
_Note: The global build script bypasses Turbo to ensure full compatibility with Windows environments._

---

## 🔧 Troubleshooting

### 1. "Internal Error" or Turbo Failures

- The `build` script has been modified to support Windows natively. Use `npm run build` instead of `turbo build`.

### 2. Node.js v25 Warnings/Errors

- If you see warnings about `SlowBuffer`, strict `DEP0190` warnings etc., don't worry. A polyfill has been added to `apps/backend/src/main.ts` and `apps/backend/src/polyfill.ts` to ensure compatibility with newer Node versions.

### 3. Port Conflicts (`EADDRINUSE`)

- If you see `EADDRINUSE`, run `npm run dev` again. The tooling often cleans up old processes, but you can manually kill processes on port `3000` or `3300` if needed.

---
