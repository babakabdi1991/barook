# Todo App

A modern, feature-rich todo list application built with React, TypeScript, Zustand, and Tailwind CSS.

## 🚀 Features

- ✅ **Add, Edit, Delete** todos
- ✅ **Toggle completion** status
- ✅ **Filter todos** (All, Active, Completed)
- ✅ **Clear completed** todos
- ✅ **Persistent storage** using localStorage
- ✅ **Responsive design** with Tailwind CSS
- ✅ **TypeScript** for type safety
- ✅ **State management** with Zustand
- ✅ **Comprehensive testing** with Vitest
- ✅ **Docker support** for easy deployment

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Testing**: Vitest + React Testing Library
- **Package Manager**: pnpm
- **Containerization**: Docker

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

## 🧪 Testing

### Run Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:ui

# Run tests once
pnpm test:run

# Run tests with coverage
pnpm test:coverage
```

### Test Coverage
The project includes comprehensive tests for:
- ✅ Zustand store (CRUD operations)
- ✅ React components (TodoForm, TodoItem, TodoList, TodoStats)
- ✅ Integration tests (Main app functionality)
- ✅ User interactions and edge cases

## 🐳 Docker

### Development with Docker
```bash
# Build and run development container
docker-compose --profile dev up

# Or build manually
docker build -f Dockerfile.dev -t todo-app-dev .
docker run -p 5173:5173 -v $(pwd):/app todo-app-dev
```

### Production with Docker
```bash
# Build and run production container
docker-compose up

# Or build manually
docker build -t todo-app .
docker run -p 80:80 todo-app
```

### Docker Compose Commands
```bash
# Start production build
docker-compose up -d

# Start development build
docker-compose --profile dev up -d

# Stop all containers
docker-compose down

# View logs
docker-compose logs -f
```

## 📁 Project Structure

```
todo-app/
├── src/                    # Source code
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Main app component
│   ├── index.css          # Global styles
│   ├── components/        # React components
│   │   ├── TodoForm.tsx   # Add new todos
│   │   ├── TodoList.tsx   # List of todos
│   │   ├── TodoItem.tsx   # Individual todo item
│   │   └── TodoStats.tsx  # Statistics and actions
│   ├── store/             # Zustand store
│   │   └── todoStore.ts   # Todo state management
│   ├── test/              # Test setup
│   │   └── setup.ts       # Vitest setup
│   └── __tests__/         # Test files
│       └── App.test.tsx   # App component tests
├── public/                # Static assets
├── index.html             # HTML template
├── Dockerfile             # Production Docker
├── Dockerfile.dev         # Development Docker
├── docker-compose.yml     # Docker Compose
├── nginx.conf             # Nginx configuration
└── README.md             # This file
```

## 🎯 Usage

### Adding Todos
1. Type your todo in the input field
2. Press Enter or click "Add" button
3. Your todo will appear in the list

### Managing Todos
- **Complete**: Click the checkbox to mark as done
- **Edit**: Double-click the todo text or click the edit button (✏️)
- **Delete**: Click the delete button (🗑️)
- **Filter**: Use the filter buttons (All, Active, Completed)

### Statistics
- View remaining items count
- Clear all completed todos with one click

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm lint         # Run ESLint

# Testing
pnpm test         # Run tests in watch mode
pnpm test:ui      # Run tests with UI
pnpm test:run     # Run tests once
pnpm test:coverage # Run tests with coverage
```

### Code Quality

The project uses:
- **ESLint** for code linting
- **TypeScript** for type checking
- **Prettier** for code formatting
- **Vitest** for testing

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Docker Deployment
```bash
# Build production image
docker build -t todo-app .

# Run container
docker run -d -p 80:80 --name todo-app todo-app
```

### Other Platforms
The app can be deployed to any platform that supports static sites:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- DigitalOcean App Platform
- Railway

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://react.dev/) for the amazing UI library
- [Vite](https://vite.dev/) for the fast build tool
- [Zustand](https://github.com/pmndrs/zustand) for simple state management
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Vitest](https://vitest.dev/) for fast unit testing
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for component testing

---

Made with ❤️ using modern web technologies
