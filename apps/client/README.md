# ⚡ NexaForge ERP — Client (Next.js + Bun)

> Modern, responsive web application for NexaForge ERP powered by Next.js 14, Bun, and Material UI v6.

---

## 🛠️ Stack

- **Runtime & Package Manager**: [Bun](https://bun.sh) v1.4+
- **Framework**: Next.js 14 (App Router)
- **UI & Styling**: Material UI v6, Tailwind CSS, Emotion
- **State & Caching**: Redux Toolkit + RTK Query
- **Authentication**: NextAuth.js (JWT strategy with role redirects)
- **Forms & Validation**: React Hook Form + Zod (using `@nexaforge/validators`)
- **Typography**: Lexend font family

---

## 🏁 Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Configure environment
cp .env.example .env.local

# 3. Start development server using Bun
bun run dev
```

App will run at `http://localhost:3000`.

---

## 🎨 UI Features

- **Responsive Side Navigation**: Adaptive drawer with distinct navigation trees for Admins, Project Managers, and Engineers.
- **Role-Based Routing Middleware**: Secure client-side redirection based on user permissions.
- **Real-Time KPI Dashboards**: Visual metrics, equipment inventory tables, upcoming schedule widgets.
- **Modern Authentication Flow**: Clean login screen with brand showcase, password visibility toggle, and demo accounts.
