# Contributing to Find Your Passion

Thank you for your interest in contributing to Find Your Passion! This document provides guidelines and instructions for contributing to the project.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git
- Expo CLI

### Development Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/yourusername/find-your-passion.git
   cd find-your-passion
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create your environment file:
   ```bash
   cp .env.example .env
   ```
5. Start the development server:
   ```bash
   npm start
   ```

## 📝 Contribution Guidelines

### Code Style

We use ESLint and Prettier for code formatting. Please ensure your code follows these standards:

```bash
# Check code style
npm run lint

# Fix code style issues
npm run lint:fix

# Format code
npm run format
```

### Commit Messages

Follow conventional commits format:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test additions or modifications
- `chore:` - Build process or auxiliary tool changes

Examples:
```bash
git commit -m "feat: add activity search functionality"
git commit -m "fix: resolve navigation issue on Android"
git commit -m "docs: update API documentation"
```

### Pull Request Process

1. Create a new branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and test them:
   ```bash
   npm test
   npm run type-check
   npm run lint
   ```

3. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

4. Push to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```

5. Create a Pull Request on GitHub:
   - Target the `develop` branch
   - Provide a clear description of your changes
   - Reference any related issues
   - Ensure all checks pass

## 🧪 Testing

### Unit Tests

- Write tests for new features
- Ensure existing tests pass
- Aim for good test coverage

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

### E2E Tests

For major features, consider adding E2E tests:

```bash
# Build for E2E testing
detox build --configuration ios.sim.debug

# Run E2E tests
detox test --configuration ios.sim.debug
```

## 📁 Project Structure

```
src/
├── app/                    # Expo Router screens
│   ├── (auth)/            # Authentication screens
│   ├── (tabs)/            # Main tab screens
│   └── _layout.tsx        # Root layout
├── components/             # Reusable components
│   ├── ui/                # UI primitives
│   └── forms/             # Form components
├── screens/               # Screen components
├── hooks/                 # Custom React hooks
├── services/              # API services
├── stores/                # Zustand stores
├── types/                 # TypeScript types
├── providers/             # Context providers
├── utils/                 # Utility functions
└── config/                # App configuration
```

## 🎨 Design Guidelines

### UI Components

- Use NativeWind for styling
- Follow the design system
- Ensure accessibility (a11y)
- Test on multiple screen sizes

### Colors

Use colors from the theme:
```javascript
import { useTheme } from '@/hooks/useTheme';

const { colors } = useTheme();
// colors.primary[500], colors.secondary[500], etc.
```

### Typography

Use consistent typography:
```javascript
<Text className="text-lg font-semibold text-neutral-900 dark:text-white">
  Your text
</Text>
```

## 🔧 Development Guidelines

### TypeScript

- Use strict TypeScript
- Define proper interfaces
- Avoid `any` type
- Use proper generics

### Performance

- Use React.memo() for expensive components
- Optimize images and assets
- Use FlatList for large lists
- Avoid unnecessary re-renders

### Security

- Never commit secrets or API keys
- Use environment variables
- Validate all inputs
- Follow security best practices

### Accessibility

- Use semantic HTML elements
- Provide alt text for images
- Ensure keyboard navigation
- Test with screen readers

## 🐛 Bug Reports

When reporting bugs, please include:

1. Clear description of the issue
2. Steps to reproduce
3. Expected vs actual behavior
4. Environment details (OS, device, version)
5. Screenshots or videos if applicable

## 💡 Feature Requests

For new features:

1. Check if the feature already exists
2. Search existing issues
3. Provide clear use case
4. Describe the proposed solution
5. Consider potential impacts

## 📚 Documentation

- Update README.md for major changes
- Document new components
- Update API documentation
- Keep examples up to date

## 🏷️ Release Process

1. Update version numbers
2. Update CHANGELOG.md
3. Create release notes
4. Tag the release
5. Deploy to stores

## 🤝 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

Examples of behavior that contributes to a positive environment:

- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what's best for the community

Examples of unacceptable behavior:

- The use of sexualized language or imagery
- Trolling, insulting/derogatory comments
- Public or private harassment
- Publishing others' private information without permission

### Enforcement

Instances of abusive behavior may be reported by contacting the project team. All complaints will be reviewed and investigated promptly and fairly.

## 📞 Contact

- **Project Maintainer**: [Your Name](mailto:your.email@example.com)
- **Discord Community**: [Join our server](https://discord.gg/findyourpassion)
- **Email**: support@findyourpassion.com

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to Find Your Passion! 🎉
