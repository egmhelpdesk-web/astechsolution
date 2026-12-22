# ACE SOLUTION Pvt. Ltd.

**A world-class, cinematic, fully responsive corporate website** for a professional casino solutions provider — casino equipment, gaming tables, poker accessories, roulette tables, slot machines, casino interiors, installation, maintenance, technical support, and custom casino projects.

> ACE SOLUTION is NOT an online casino or betting platform. It is an international premium provider of physical casino equipment and interior solutions.

## Tech Stack

### Frontend — `frontend/`
- React 18 + Vite 5
- React Router DOM 6
- Tailwind CSS 3
- Framer Motion
- Axios
- Lucide React icons

### Backend — `backend/`
- Node.js + Express
- REST API for the contact form
- Input validation (express-validator)
- Email-ready service (Nodemailer, SMTP configurable via `.env`)
- Scalable structure for future expansion

## Getting Started

### 1. Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env   # then edit values
npm run dev            # http://localhost:5000
```

The frontend dev server proxies `/api` requests to `http://localhost:5000`.

### Contact API
`POST /api/contact` — accepts `{ name, company, phone, email, subject, message }` and returns a success response. Messages are logged and (optionally) emailed via SMTP if configured.

## Project Structure

```
frontend/
  assets/          # static assets
  components/
    layout/        # Navbar, Footer, FloatingButtons, MainLayout
    sections/      # Hero, AboutPreview, ServicesShowcase, etc.
    ui/            # reusable design-system components
  pages/           # Home, About, Services, Products, Projects, Gallery, FAQ, Contact
  layouts/         # MainLayout
  hooks/           # useSEO, useCountUp
  context/         # (reserved)
  services/        # axios api client
  utils/           # images, helpers
  routes/          # AppRoutes
  data/            # all content data
  animations/      # framer-motion variants
  styles/          # global styles

backend/
  controllers/     # contactController
  routes/          # contactRoutes
  middleware/      # validation, errorHandler
  models/          # Message
  services/        # emailService
  config/          # env config
  utils/           # ApiError
  server.js
  app.js
```

## Design System

- **Primary** `#F59E0B` · **Secondary** `#0A0A0A` · **Accent** `#F59E0B`
- **Background** `#FFFFFF` · **Surface** `#FFFFFF` · **Text** `#0A0A0A` · **Borders** `#E5E5E5`
- Black, white, golden — premium, luxurious.

## License
© ACE SOLUTION Pvt. Ltd. All rights reserved.

# astechsolution
