# Customer Management System (ReactCMS)

A comprehensive Customer Management System built with ReactJS and Vite. This application provides a complete solution for managing customer data with features like authentication, CRUD operations, search, pagination, and responsive design.

## Features

### Core Features
- **Authentication System**: Secure login with protected routes
- **Dashboard**: Overview of customer statistics and quick actions
- **Customer Management**: Complete CRUD operations for customer data
- **Search & Filter**: Real-time search functionality
- **Pagination**: Efficient data handling with pagination
- **Form Validation**: Client-side validation for all forms
- **Responsive Design**: Mobile-first responsive UI

### Customer Fields
- Name
- Email
- Mobile Number
- Address
- Status (Active/Inactive)

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **UI Framework**: Bootstrap 5
- **Icons**: React Icons

## Project Structure

```
reactcms/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── Pagination.jsx
│   │   └── customer/
│   │       ├── CustomerTable.jsx
│   │       ├── CustomerCard.jsx
│   │       ├── CustomerForm.jsx
│   │       ├── CustomerDetails.jsx
│   │       └── SearchBar.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useCustomers.js
│   │   └── useForm.js
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CustomerList.jsx
│   │   ├── AddCustomer.jsx
│   │   ├── EditCustomer.jsx
│   │   └── ViewCustomer.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── customerService.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .env.example
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd reactcms
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your API endpoints:
   ```
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Default Login Credentials

```
Email: admin@example.com
Password: password
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user

### Customers
- `GET /api/customers` - List all customers (with pagination)
- `GET /api/customers/:id` - Get customer details
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

Your Name

## Acknowledgments

- React Team
- Vite Team
- Bootstrap Team
