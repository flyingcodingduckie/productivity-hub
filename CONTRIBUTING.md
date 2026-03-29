# Contributing to Productivity Hub

Thank you for your interest in contributing to Productivity Hub! We welcome contributions from everyone. This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions with other contributors and maintainers.

## How to Contribute

### Reporting Bugs

1. **Check existing issues** to avoid duplicates
2. **Create a new issue** with a clear title and description
3. **Include steps to reproduce** the bug
4. **Attach screenshots** if applicable
5. **Specify your environment** (device, OS version, app version)

### Suggesting Features

1. **Check existing issues** for similar suggestions
2. **Create a new issue** with the "enhancement" label
3. **Describe the feature** and its use case
4. **Explain the benefits** to users

### Submitting Code Changes

1. **Fork the repository** on GitHub
2. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** following the code style guidelines
4. **Test your changes** thoroughly
5. **Commit with clear messages**:
   ```bash
   git commit -m "Add: description of your changes"
   ```
6. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Open a Pull Request** with a clear description

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/productivity-hub.git
   cd productivity-hub
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Run tests**
   ```bash
   pnpm test
   ```

## Code Style Guidelines

- **TypeScript**: Use strict typing, avoid `any`
- **Naming**: Use camelCase for variables/functions, PascalCase for components
- **Comments**: Add comments for complex logic
- **Formatting**: Run `pnpm format` before committing
- **Linting**: Run `pnpm lint` and fix any issues

## Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Dependency updates, build changes

**Example:**
```
feat: Add task search functionality

Implement search bar on Tasks screen to filter tasks by title.
Supports partial matching and case-insensitive search.

Closes #42
```

## Testing

- **Write tests** for new features
- **Ensure all tests pass** before submitting PR:
  ```bash
  pnpm test
  ```
- **Test on multiple devices** if possible (iOS, Android, Web)

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new functionality
3. **Ensure CI passes** (TypeScript checks, linting)
4. **Request review** from maintainers
5. **Address feedback** and make requested changes
6. **Squash commits** if requested

## Areas for Contribution

- **Features**: New productivity features, UI improvements
- **Bug Fixes**: Fixing reported issues
- **Documentation**: Improving README, adding examples
- **Testing**: Adding unit tests, integration tests
- **Performance**: Optimizing app speed and battery usage
- **Accessibility**: Improving accessibility features

## Questions?

- Open an issue with the "question" label
- Check existing issues for similar questions
- Contact maintainers directly

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Productivity Hub! 🎉
