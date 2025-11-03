# Contributing to AuroraDocs

Thank you for your interest in contributing to AuroraDocs! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/AuroraDocs.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit your changes: `git commit -m "Add your descriptive commit message"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Guidelines

### Code Style

- Use functional components with hooks
- Follow the existing code structure and naming conventions
- Use meaningful variable and function names
- Keep components small and focused on a single responsibility
- Use TailwindCSS classes for styling (avoid inline styles)
- Use common components from `/src/components/common` when possible

### Component Structure

```jsx
// Import statements
import { useState } from 'react';
import { Button, Card } from '../common';

// Component definition
export const MyComponent = ({ prop1, prop2 }) => {
  // State and hooks
  const [state, setState] = useState();

  // Event handlers
  const handleClick = () => {
    // ...
  };

  // Render
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
};
```

### State Management

- Use Zustand stores for global state
- Use local state (useState) for component-specific state
- Create custom hooks for reusable logic

### API Integration

- All API calls should go through service files in `/src/services`
- Use the centralized API client from `api.service.js`
- Handle errors appropriately with try-catch blocks

### Internationalization

- Use the `useTranslation` hook for all user-facing text
- Add new translations to both `en.json` and `id.json`
- Use descriptive translation keys

### Testing

- Test your changes in both light and dark mode
- Test on different screen sizes (mobile, tablet, desktop)
- Ensure all links and buttons work correctly
- Check console for any errors or warnings

## Pull Request Guidelines

- Keep PRs focused on a single feature or bug fix
- Write clear, descriptive commit messages
- Update documentation if needed
- Include screenshots for UI changes
- Reference any related issues

## Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
- `feat(ai): add support for Claude AI model`
- `fix(documents): resolve upload progress bar issue`
- `docs(readme): update installation instructions`

## Questions?

If you have questions or need help, feel free to:
- Open an issue
- Contact the maintainers
- Check existing documentation

Thank you for contributing to AuroraDocs! 🎉
