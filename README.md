# urmom-webapp-starter

A modern React starter template built with Vite, TypeScript, Bootstrap, and Bun.

## 🚀 Tech Stack

- **Vite** - Next-generation frontend tooling
- **React 19.2** - A JavaScript library for building user interfaces
- **TypeScript 5.9** - Typed superset of JavaScript
- **Bun 1.1.38** - All-in-one JavaScript runtime and toolkit
- **Bootstrap 5** - Powerful CSS framework
- **React Bootstrap 2.10** - Bootstrap components as React components
- **React Router 7** - Declarative routing for React
- **Font Awesome 7.1** - Scalable vector icons for React

## ✨ Features

- ✅ Functional Component Pattern
- ✅ Custom Hooks (`useFetch`, `useLocalStorage`)
- ✅ React Router for Page Routing
- ✅ API Data Consumption Examples
- ✅ TypeScript for Type Safety
- ✅ Bootstrap 5 Styling
- ✅ Hot Module Replacement (HMR)
- ✅ ESLint Configuration

## 📁 Project Structure

```
src/
├── components/    # Reusable React components
├── pages/         # Page components for routing
├── hooks/         # Custom React hooks
├── services/      # API services and external integrations
├── types/         # TypeScript type definitions
└── main.tsx       # Application entry point
```

## 🛠️ Getting Started

### Prerequisites
- Install unzip package
   ```bash
   sudo apt install unzip
   ```

- [Bun](https://bun.sh/) 1.1.38 or later

   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```


### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/urmom0x/urmom-webapp-starter.git
   cd urmom-webapp-starter
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Start the development server:
   ```bash
   bun run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `bun run dev` - Start the development server
- `bun run build` - Build for production
- `bun run preview` - Preview the production build
- `bun run lint` - Run ESLint

## 🎯 Custom Hooks

### useFetch

A custom hook for fetching data from APIs with loading and error states:

```typescript
const { data, loading, error, refetch } = useFetch<User[]>('https://api.example.com/users');
```

### useLocalStorage

A custom hook for persisting state to localStorage:

```typescript
const [value, setValue] = useLocalStorage('key', initialValue);
```

## � Font Awesome Icons

The starter includes Font Awesome 7.1 with all solid icons available. Use the `FontAwesomeIcon` component to display icons:

```typescript
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// In your component
<FontAwesomeIcon icon="user" />
<FontAwesomeIcon icon="envelope" />
<FontAwesomeIcon icon="star" spin />
<FontAwesomeIcon icon="heart" size="2x" color="red" />
```

All solid icons are pre-loaded and available by their string names. For more icon sets (regular, brands, etc.), install the corresponding packages:

```bash
bun add @fortawesome/free-regular-svg-icons @fortawesome/free-brands-svg-icons
```

## �🌐 Routes

- `/` - Home page
- `/users` - Users list (demonstrates API fetching)
- `/posts` - Posts list (demonstrates API fetching)
- `/about` - About page with project information

## 🧪 Example API Integration

The starter includes examples of consuming data from the JSONPlaceholder API:

- Fetching users
- Fetching posts
- Error handling
- Loading states
- Refetch functionality

## 📦 Building for Production

```bash
bun run build
```

The built files will be in the `dist` directory.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
