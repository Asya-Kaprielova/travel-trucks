# 🚐 Travel Trucks

**Travel Trucks** is a campervan rental web application that helps users find the perfect vehicle for their next adventure. The platform provides a catalog of available campers, allowing users to explore vehicle details, apply filters, browse photo galleries, read customer reviews, and submit booking requests.

## 🌐 Live Demo

**[View Travel Trucks](https://travel-trucks-vert-gamma.vercel.app/)**

## 📂 Repository

**[GitHub Repository](https://github.com/Asya-Kaprielova/travel-trucks-backend)**

---

## ✨ Features

- **Home Page** — an introductory landing page with navigation to the camper catalog.
- **Camper Catalog** — browse available campervans with photos, descriptions, prices, ratings, and locations.
- **Advanced Filtering** — search campers by location, vehicle form, engine type, and transmission.
- **Load More** — progressively load additional camper listings with pagination.
- **Camper Details** — explore detailed vehicle specifications, descriptions, equipment, and features.
- **Image Gallery** — browse camper photos using an interactive thumbnail gallery.
- **Customer Reviews** — view customer feedback and ratings for individual campers.
- **Booking Requests** — submit a booking request through a contact form.
- **Responsive Design** — an interface adapted for different screen sizes.

---

## 🛠️ Tech Stack

| Technology | Description |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | Component-based UI development |
| TypeScript | Static typing and improved code reliability |
| Axios | HTTP requests and API communication |
| TanStack Query | Server-state management and query provider |
| CSS Modules | Component-scoped styling |
| ESLint | Code quality and linting |

---

## 📁 Project Structure

```text
travel-trucks-backend/
├── public/                     # Static assets and images
├── src/
│   ├── app/
│   │   ├── catalog/
│   │   │   ├── [id]/           # Camper details page
│   │   │   ├── page.tsx        # Camper catalog page
│   │   │   └── catalog.module.css
│   │   ├── page.tsx            # Home page
│   │   ├── layout.tsx          # Root application layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── common/             # Shared components
│   ├── providers/
│   │   └── QueryProvider.tsx   # React Query provider
│   ├── services/
│   │   └── api.ts              # API configuration and requests
│   └── types/
│       └── camper.ts           # TypeScript interfaces and DTOs
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## ⚙️ Getting
