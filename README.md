# Food Delivery App

Food ordering mobile app built with React Native, Expo and Supabase.

## What it does

- Sign up and sign in with email and password
- Normal users land on the menu, admins land on the admin pages
- Menu is fetched from the `products` table
- Admins can create, edit and delete products
- Checkout saves the order in the `orders` table and shows "Order placed"

## Setup

1. Install packages

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your Supabase project url and anon key.

3. In the Supabase SQL editor run `supabase/orders.sql` to create the `orders` table.

4. Start the app

   ```bash
   npx expo start
   ```

## Making someone an admin

Open the `profiles` table in Supabase and set the `group` column of that user to `ADMIN`.
They need to sign in again and they will land on the admin pages.

## Notes

The Orders tab still shows sample data from `assets/data/orders.ts`.
