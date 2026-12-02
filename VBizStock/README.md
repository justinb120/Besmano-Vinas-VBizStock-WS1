# VBizStock – Sales and Inventory Management System

VBizStock is a web-based Sales and Inventory Management System designed to help small businesses manage product information, monitor available stock, and record sales transactions.

> **Project Scope Notice:** This is a partial version of the proposed system, not the complete/final version. For the current implementation, the project focuses on two major tables: **Product** and **Sale**. Related tables, such as Category and Sale Item, are used to support these main functions. Other planned features and modules may not yet be fully implemented.

The application uses **Supabase as its database platform**, with a PostgreSQL database. The frontend is built with React and Vite, while the backend uses Node.js and Express.

**Live Website:** https://vbizstock.vercel.app/

---

## Project Scope

The current version focuses on these two major areas:

1. **Product** – Handles product records, including product name, SKU, category, prices, stock quantity, reorder level, and status.
2. **Sale** – Handles checkout transactions and records the products and quantities included in each sale. The `sale_item` table stores the individual items belonging to a sale.

This version demonstrates the basic product inventory and sales processes. It should not be considered the complete implementation of every feature originally proposed for the system.

---

## Main Features

### Product Inventory
- Add new products.
- View product details.
- Update product information.
- Delete product records.
- Search products by name or SKU.
- Filter products by category.
- View unit price, cost price, and stock quantity.
- Identify low-stock and out-of-stock products.
- Manage product categories used by the product records.

### Sales
- View active products available for checkout.
- Search products by name or SKU.
- Enter product quantities.
- Add products to a shopping cart.
- Check quantities against available stock.
- Complete a sales transaction.
- Automatically reduce product stock after a successful sale.
- View sale-item history.

### Dashboard
- View product and inventory summaries.
- Monitor sales totals.
- Review low-stock products.
- View recent inventory movements and stock information.

*Some dashboard information is supported by additional database tables and may be limited by the current project scope and available records.*

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | Frontend user interface |
| Vite | Frontend development server and build tool |
| React Router | Application navigation |
| Node.js | JavaScript runtime |
| Express.js | Backend API |
| Supabase | Hosted database platform |
| PostgreSQL | Relational database used by Supabase |
| `pg` | PostgreSQL database connection |
| Vercel | Application deployment and serverless API hosting |

---

## Database

The project uses **Supabase**, which provides a hosted PostgreSQL database.

The database schema file is located at:

```text
database/supabase_schema.sql
```

The SQL file contains the PostgreSQL schema used by the application. The schema includes the following tables:

| Table | Purpose |
|---|---|
| `product` | Stores product details, prices, stock quantities, reorder levels, and status. |
| `sale` | Stores sales transaction records, dates, discounts, and total amounts. |
| `sale_item` | Stores the products, quantities, prices, discounts, and subtotals included in each sale. |
| `category` | Stores product categories linked to products. |
| `supplier` | Stores supplier information. |
| `product_supplier` | Connects products and suppliers. |
| `inventory_movement` | Records stock-in, stock-out, adjustment, and return activities. |
| `app_settings` | Stores application setting values. |

Although the schema contains supporting tables, the current project implementation is focused mainly on the **Product** and **Sale** areas. The presence of a table in the schema does not mean that every related module is fully implemented in this version.

### Supabase Setup

1. Create or open your Supabase project.
2. Open the **SQL Editor** in the Supabase dashboard.
3. Open `database/supabase_schema.sql` from this project.
4. Copy the SQL statements and run them in the SQL Editor if the schema has not already been created.
5. Get the database connection string from your Supabase project.

For deployment using Vercel serverless functions, use the Supabase **Transaction Pooler** connection string where appropriate.

---

## Project Structure

```text
VBizStock/
├── api/
│   └── index.js                 # Vercel serverless API entry point
├── database/
│   └── supabase_schema.sql      # PostgreSQL schema for Supabase
├── server/
│   ├── dev.js                   # Local Express development server
│   └── routes.js                # Backend API routes and database operations
├── src/
│   ├── components/
│   │   ├── hooks.js             # Shared React hooks and form helpers
│   │   ├── Layout.jsx           # Main application layout
│   │   └── Modal.jsx            # Reusable modal component
│   ├── pages/
│   │   ├── Dashboard.jsx        # Dashboard page
│   │   ├── Products.jsx         # Product inventory page
│   │   └── Sales.jsx            # Sales and checkout page
│   ├── api.js                   # Frontend API helper
│   ├── App.jsx                  # Application routes
│   ├── main.jsx                 # React entry point
│   └── style.css                # Application styles
├── .env                         # Local environment variables (not committed)
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json                  # Vercel routing configuration
└── vite.config.mjs              # Vite configuration
```

---

## Requirements

Before running the project, make sure you have:

- Node.js 22 or later
- npm
- A Supabase project
- A code editor, such as Visual Studio Code

---

## Installation and Setup

### 1. Get the Project

Download or clone the project repository, then open the `VBizStock` folder in your code editor.

```bash
git clone <your-repository-url>
cd VBizStock
```

If you downloaded the ZIP file, extract it and open the extracted project folder.

### 2. Install Dependencies

Run this command in the project terminal:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder of the project and add the required Supabase database connection:

```env
DATABASE_URL=your_supabase_transaction_pooler_connection_string
CLIENT_URL=http://localhost:5173
```

Keep your actual database connection string private. Do not commit the `.env` file or share database credentials publicly.

### 4. Run the Application

Start the frontend and local API together:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```


## Deployment

The project includes a `vercel.json` configuration for deployment on Vercel.

1. Push the project to a GitHub repository.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Use the Vite framework preset.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Add the required environment variables in the Vercel project settings, including `DATABASE_URL` and any required `CLIENT_URL` value.
8. Deploy the project.

After changing environment variables in Vercel, redeploy the application for the changes to take effect.

---

## Limitations of This Version

- This is not the full version of the proposed V&BizStock system.
- The current implementation focuses on two major tables: Product and Sale.
- Category and Sale Item are supporting tables used by the main functions.
- Other tables may exist in the Supabase database schema without having complete user-facing modules.
- Additional features and modules may be developed in future versions.
- Review API authentication and access permissions before using the deployed application with real business data.

---

## Project Information

| Item | Details |
|---|---|
| Project Name | V&BizStock |
| Project Type | Web-Based Sales and Inventory Management System |
| Current Scope | Product and Sale |
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database Platform | Supabase |
| Database Type | PostgreSQL |
| Deployment Platform | Vercel |

---

## If you want to see the final version

**Live Website:** https://vbizstock-finalver.vercel.app/

Login:

admin: user = admin, passsword = 12345678
staff: user = staff, passsword = 12345678
