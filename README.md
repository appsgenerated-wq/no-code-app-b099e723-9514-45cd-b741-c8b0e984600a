# FoodieFind - A Manifest-Powered Food App

This is a complete full-stack food discovery and ordering application built with React and a Manifest backend. It provides user authentication, restaurant listings, menu management for restaurant owners, and order history for customers.

## Core Features

- **User Authentication**: Secure sign-up and login for customers and restaurant owners.
- **Restaurant Browsing**: Publicly view a list of all available restaurants.
- **Menu Management**: Restaurant owners can log in to add and view items for their own restaurant.
- **Order History**: Customers can view a list of their past orders.
- **Automatic Admin Panel**: A complete admin dashboard is available at `/admin` for managing all data.

## Tech Stack

- **Backend**: Manifest (YAML-based backend-as-a-service)
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **API Client**: Manifest SDK (`@mnfst/sdk`)

## Getting Started

### Prerequisites

- Node.js and npm
- A Manifest account and the Manifest CLI (for backend deployment)

### Frontend Setup

1.  **Clone or download the repository.**
2.  **Navigate to the project directory:**
    ```bash
    cd foodie-find-app
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    # It is recommended to also install heroicons for icons
    # npm install @heroicons/react 
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Backend Setup

1.  **Deploy the Manifest Backend:**
    - Take the content from the `manifest.yml` file.
    - Use the Manifest dashboard or CLI to create and deploy a new application with this schema.
2.  **Update `APP_ID`:**
    - Once your backend is deployed, Manifest will provide you with an `APP_ID`.
    - Open `src/constants.js` and replace the placeholder `APP_ID` with your actual ID.

### Accessing the Admin Panel

- The auto-generated admin panel is available at `/admin` of your deployed backend URL.
- **Default Credentials**:
    - **Email**: `admin@manifest.build`
    - **Password**: `admin`

### Demo Users

To quickly test the application, you can create the following users in the admin panel:

- **Customer**:
    - Email: `customer@example.com`
    - Password: `password`
    - Role: `customer`
- **Restaurant Owner**:
    - Email: `owner@example.com`
    - Password: `password`
    - Role: `owner`

After creating the owner, you can create a `Restaurant` and assign it to this user to test the menu management features.