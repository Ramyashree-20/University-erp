# University ERP Frontend

React frontend for the University ERP system.

## Technology Stack
- React 18
- Material-UI (MUI) 5
- React Router v6
- Axios
- Formik + Yup (form handling)
- Chart.js (data visualization)

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation
```bash
npm install
```

### Running the Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

### Building for Production
```bash
npm run build
```

## Project Structure
See `/PROJECT_STRUCTURE.md` for detailed structure.

## Environment Variables
Create a `.env.local` file:
```
REACT_APP_API_URL=http://localhost:8000/api
```

## Available Scripts
- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App

## Features
- ✅ Authentication with JWT
- ✅ Protected routes with role-based access
- ⏳ Admin dashboard
- ⏳ Student portal
- ⏳ Faculty interface
- ⏳ Admission management
- ⏳ Finance management

## License
MIT
