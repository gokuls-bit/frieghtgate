# 🚀 Logistics Insurance Dashboard

A full-stack application built with Next.js for managing and quoting cargo insurance. This dashboard features robust user authentication, an admin panel for provider management, dynamic quote generation, and a premium subscription model powered by Stripe.

---

## ✨ Features

-   **Admin Panel**: A secure area for administrators to perform CRUD operations on insurance providers.
-   **Dynamic Quoting**: Users can input shipment details to receive real-time insurance quotes from multiple providers.
-   **Authentication**: Secure login system using NextAuth.js with credentials (email/password).
-   **Subscription Model**: Integration with Stripe Checkout for users to upgrade to a premium plan.
-   **Role-Based Access**: Different user roles (e.g., 'user', 'admin') to control access to features.
-   **Database Seeding**: A simple script to populate your database with initial test data.

---

## 🛠️ Tech Stack

-   **Framework**: Next.js (App Router)
-   **Styling**: Tailwind CSS
-   **Database**: MongoDB with Mongoose
-   **Authentication**: NextAuth.js
-   **Payments**: Stripe
-   **Validation**: Zod
-   **Testing**: Vitest

---

## ⚙️ Getting Started

### 1. **Prerequisites**

-   Node.js (v18 or later)
-   MongoDB database URI
-   Stripe account with API keys

### 2. **Installation**

Clone the repository and install the dependencies.

```bash
git clone <your-repo-url>
cd logistics-insurance-dashboard
npm install