# ShopEasy - E-Commerce Cross-Platform Application

## Project Structure

```
Situated_Assignment/
├── Architecture/                    # Design Artifacts
│   ├── logical_architecture.puml    # Layered Architecture (PlantUML)
│   ├── package_diagram.puml         # Package Diagram showing SoC
│   ├── component_interaction.puml   # Component Interaction Diagram
│   ├── er_diagram.puml              # ER Model (PlantUML)
│   └── database_schema.sql          # PostgreSQL DDL
│
└── ECommerceApp/                    # Application Code
    ├── App.js                       # Root component
    ├── package.json                 # Dependencies
    ├── src/
    │   ├── context/                 # State Management (React Context)
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   ├── data/                    # Mock Data
    │   │   └── products.js
    │   ├── navigation/              # Navigation (React Navigation)
    │   │   └── AppNavigator.js
    │   └── screens/                 # UI Screens
    │       ├── LoginScreen.js
    │       ├── RegisterScreen.js
    │       ├── DashboardScreen.js
    │       ├── ProductDetailScreen.js
    │       └── CartScreen.js
    └── backend/                     # REST API
        ├── server.js
        ├── middleware/auth.js
        └── routes/
            ├── auth.js
            ├── products.js
            ├── cart.js
            └── orders.js
```

## Architecture Overview

### Technology Stack
- **Frontend**: React Native (Expo) - Cross-platform mobile (iOS + Android)
- **Backend**: Node.js + Express.js (REST API)
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)

### Logical Architecture (N-Tier / Layered)

| Layer | Responsibility | Technology |
|-------|---------------|------------|
| Presentation | UI rendering, user interaction | React Native, React Navigation |
| Business Logic | Auth, product management, orders | Express.js controllers |
| Data Access | Repository pattern, query abstraction | pg (node-postgres) |
| Data | Persistent storage | PostgreSQL |

### Design Principles Applied
- **Separation of Concerns**: Each layer has distinct responsibility
- **Single Codebase**: React Native targets both iOS and Android
- **Stateless API**: JWT-based authentication, no server-side sessions
- **Component-Based UI**: Reusable React components

## Setup & Run

### Frontend (React Native)
```bash
cd ECommerceApp
npm install
npx expo start
```

### Backend
```bash
cd ECommerceApp/backend
npm install
cp .env.example .env
npm run dev
```

## UML Diagrams
Diagrams are in PlantUML format (.puml). Render them using:
- VS Code PlantUML extension
- Online: https://www.plantuml.com/plantuml/uml
- CLI: `java -jar plantuml.jar *.puml`
