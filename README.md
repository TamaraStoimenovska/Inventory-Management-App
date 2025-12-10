
## 👌 Quick Start

1. Create a `.env.local` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/inventory_db"
NEXT_PUBLIC_STACK_PROJECT_ID="your_stack_project_id"
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY="your_publishable_key"
STACK_SECRET_SERVER_KEY="your_secret_key"
```

2. Set up your database:

```bash
npx prisma migrate dev
npx prisma generate
```

3. Start the development server:

```bash
npm run dev
```

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Stack Auth Documentation](https://docs.stack-auth.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Recharts Documentation](https://recharts.org/)
- [Vercel Deployment Guide](https://vercel.com/docs)


Your app will be available at: [http://localhost:3000](http://localhost:3000)

## ⚙️ Tech Stack

- **Next.js 15** – React framework with App Router and Server Components
- **React 19** – Component-based UI development with latest features
- **TailwindCSS** – Utility-first CSS for modern styling
- **Stack Auth** – Modern authentication solution (replaces NextAuth.js)
- **Prisma** – Type-safe database ORM with migrations
- **PostgreSQL** – Robust relational database
- **Lucide Icons** – Clean and beautiful icon pack
- **Recharts** – Data visualization for analytics
- **TypeScript** – Type safety and enhanced developer experience
- **Vercel** – Deployment and hosting platform

---

## ⚡️ Features

- 🔐 **Modern Authentication** - Secure user registration and login with Stack Auth
- 📊 **Dashboard Analytics** - Real-time metrics, charts, and inventory insights
- 📦 **Product Management** - Complete CRUD operations for inventory items
- 🔍 **Search & Filtering** - Find products quickly with search functionality
- 📄 **Pagination** - Efficient data loading for large inventories
- ⚠️ **Low Stock Alerts** - Automated notifications for inventory levels
- 💰 **Value Tracking** - Monitor total inventory value and financial metrics
- 📈 **Visual Analytics** - Interactive charts showing inventory trends
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- 🎨 **Modern UI** - Clean, professional interface with TailwindCSS
- 🚀 **Server Actions** - Form handling with Next.js Server Actions
- 🔄 **Real-time Updates** - Instant UI updates after data changes
