# Quick Start Guide

Get the Restaurant Ordering Platform running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn installed
- Stripe account (free test account works)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Stripe Keys

1. Go to [https://dashboard.stripe.com/test/apikeys](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Publishable key** (starts with `pk_test_`)
3. Copy your **Secret key** (starts with `sk_test_`)

### 3. Create .env File

```bash
cp .env.example .env
```

Edit `.env` and add your Stripe keys:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Setup Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database and tables
npm run db:push

# Add sample data
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Open Browser

Visit [http://localhost:3000](http://localhost:3000)

## Testing Payments

Use these test card numbers in Stripe:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`

Use any future expiry date, any CVC, and any postal code.

## What's Next?

- Browse the menu at `/shop`
- Add items to cart
- Complete checkout with test card
- View order confirmation

## Troubleshooting

**Database errors?**
```bash
rm prisma/dev.db
npm run db:push
npm run db:seed
```

**Stripe errors?**
- Verify keys are correct in `.env`
- Check keys start with `pk_test_` and `sk_test_`

**Port already in use?**
- Change port: `npm run dev -- -p 3001`

## Need Help?

Check the full [README.md](./README.md) for detailed documentation.
