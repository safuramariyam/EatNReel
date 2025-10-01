# My React Auth Project

This project is a React application designed for user and food partner authentication. It features separate login and registration pages for both users and food partners, utilizing a cohesive design with light and dark mode support.

## Project Structure

```
my-react-auth
├── src
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles
│   │   ├── theme.css
│   │   ├── auth.css
│   │   └── App.css
│   ├── components
│   │   ├── auth
│   │   │   ├── UserLogin.jsx
│   │   │   ├── UserRegister.jsx
│   │   │   ├── PartnerLogin.jsx
│   │   │   └── PartnerRegister.jsx
│   │   └── shared
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       └── FormLayout.jsx
│   ├── routes
│   │   └── AppRoutes.jsx
│   └── assets
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Features

- **User Authentication**: Login and registration forms for users.
- **Food Partner Authentication**: Login and registration forms for food partners.
- **Theming**: CSS variables for light and dark modes that adapt to system settings.
- **Reusable Components**: Shared components for buttons and inputs to maintain consistency.

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd my-react-auth
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

## Acknowledgments

- This project utilizes React for building user interfaces.
- Vite is used as the build tool for fast development and optimized production builds.