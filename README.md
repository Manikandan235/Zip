# MyStore - Premium E-commerce Experience

MyStore is a modern, high-performance e-commerce platform built with a focus on visual excellence, smooth user experience, and a robust technical foundation.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [GSAP](https://greensock.com/gsap/) (GreenSock Animation Platform)
- **Database:** [PostgreSQL](https://www.postgresql.org/) (via [Neon](https://neon.tech/))
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication:** [Better Auth](https://better-auth.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Payments:** [Razorpay](https://razorpay.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## ✨ Key Features

- **Premium Design:** A warm, sophisticated color palette and elegant typography.
- **Dynamic Animations:** Smooth entry and interaction animations using GSAP.
- **Responsive Layout:** Fully optimized for mobile, tablet, and desktop.
- **Server-Side Rendering:** Optimized SEO and performance via Next.js Server Components.
- **Modern Database Layer:** Type-safe database queries with Drizzle ORM.
- **Seamless Auth:** Secure user authentication and management.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- A PostgreSQL database (Neon recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/my-store.git
   cd my-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add your credentials:
   ```env
   DATABASE_URL=your_postgres_url
   NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key
   # ... other environment variables
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## 📜 License

This project is licensed under the MIT License.
