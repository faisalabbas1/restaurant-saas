# Restaurant Ordering Platform - SaaS MVP

A professional B2B SaaS platform for restaurant ordering and delivery, built with Next.js 14, TypeScript, Prisma, and Stripe.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for modern, responsive design
- **Prisma ORM** with SQLite database
- **Stripe Integration** for secure payments
- **Shopping Cart** with persistent state
- **4 Main Pages**: Homepage, Shop, Checkout, Confirmation
- **Demo Restaurant** with sample products
- **Fully Responsive** design (mobile + desktop)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- **Stripe Account** (for payment processing)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd restaurant-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your Stripe keys:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
   STRIPE_SECRET_KEY=sk_test_your_secret_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

   **Getting Stripe Keys:**
   - Sign up at [stripe.com](https://stripe.com)
   - Go to [Dashboard > Developers > API keys](https://dashboard.stripe.com/test/apikeys)
   - Copy your **Publishable key** and **Secret key** (test mode)

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Push schema to database
   npm run db:push

   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
restaurant-saas/
├── app/                      # Next.js App Router pages
│   ├── api/                  # API routes
│   │   ├── create-order/
│   │   ├── create-payment-intent/
│   │   └── order/[paymentIntentId]/
│   ├── checkout/             # Checkout page
│   ├── confirmation/         # Order confirmation page
│   ├── shop/                 # Shop/Menu page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Homepage
│   └── globals.css           # Global styles
├── components/               # React components
│   ├── CartProvider.tsx
│   ├── CheckoutForm.tsx
│   ├── Navbar.tsx
│   └── ProductCard.tsx
├── lib/                      # Utility libraries
│   ├── prisma.ts            # Prisma client instance
│   └── stripe.ts            # Stripe client instance
├── prisma/                   # Prisma configuration
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeding script
├── store/                    # State management
│   └── cart-store.ts        # Zustand cart store
└── public/                   # Static assets
```

## 🗄️ Database Schema

The application uses the following Prisma models:

- **Restaurant**: Restaurant information
- **Product**: Menu items/products
- **Order**: Customer orders
- **OrderItem**: Individual items in an order

## 💳 Stripe Test Cards

For testing payments, use these Stripe test card numbers:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **3D Secure**: `4000 0025 0000 3155`

Use any future expiry date, any 3-digit CVC, and any postal code.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## 🚢 Deployment

### Deploy to Vercel

1. **Push your code to GitHub**

2. **Import project in Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure environment variables**
   - Add all variables from your `.env` file
   - Update `NEXT_PUBLIC_APP_URL` with your Vercel URL

4. **Deploy**
   - Vercel will automatically deploy on push
   - Or click "Deploy" manually

### Database on Vercel

For production, consider using:
- **PostgreSQL** (via Vercel Postgres, Supabase, or Railway)
- Update `DATABASE_URL` in your environment variables
- Update Prisma schema `datasource` to use `postgresql`

## 🔧 Configuration

### Changing the Database

To switch from SQLite to PostgreSQL:

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update `.env` with PostgreSQL connection string

3. Run `npm run db:push`

## 🎨 Customization

### Styling

- Tailwind config: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Primary color: Red (`primary-600`)

### Adding Products

1. Use Prisma Studio: `npm run db:studio`
2. Or update `prisma/seed.ts` and re-run seeding

## 🐛 Troubleshooting

### Database Issues

```bash
# Reset database
rm prisma/dev.db
npm run db:push
npm run db:seed
```

### Stripe Issues

- Ensure your Stripe keys are correct
- Check that you're using test mode keys
- Verify `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` starts with `pk_test_`
- Verify `STRIPE_SECRET_KEY` starts with `sk_test_`

### Build Issues

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (dev) / PostgreSQL (production)
- **ORM**: Prisma
- **Payments**: Stripe
- **State Management**: Zustand
- **Icons**: Lucide React

## 📄 License

This project is proprietary and confidential.

## 👨‍💻 Development

### Adding New Features

1. **New Page**: Create in `app/` directory
2. **New Component**: Create in `components/` directory
3. **New API Route**: Create in `app/api/` directory
4. **Database Changes**: Update `prisma/schema.prisma` and run `npm run db:push`

### Code Style

- Use TypeScript for all files
- Follow Next.js 14 App Router conventions
- Use Tailwind CSS for styling
- Keep components small and focused

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Review Stripe documentation: [stripe.com/docs](https://stripe.com/docs)
- Review Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)

## 🎯 Next Steps (Future Enhancements)

- [ ] Admin dashboard for restaurant management
- [ ] Email notifications (SendGrid integration)
- [ ] Order tracking
- [ ] Customer accounts
- [ ] Multiple restaurant support
- [ ] Real-time order updates
- [ ] Advanced analytics
- [ ] Mobile app (React Native)

---

**Built with ❤️ for the restaurant industry**
