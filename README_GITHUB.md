# Productivity Hub

A modern, feature-rich personal productivity mobile app built with React Native and Expo. Combine task management, time planning, and goal tracking all in one beautiful app.

## Features

### 📋 Task Management
- **Create, edit, and delete tasks** with ease
- **Priority levels** (High, Medium, Low) with visual indicators
- **Due date management** to stay organized
- **Task filtering** (All, Today, Overdue, Completed)
- **Quick task completion** from any screen
- **Persistent storage** using AsyncStorage

### ⏰ Time Planning
- **Schedule time blocks** for your day
- **Visual time block display** with color-coded activities
- **Customizable reminders** (0, 5, 15, 30 minutes before)
- **Daily schedule view** to see your entire day at a glance
- **Flexible time management** to adapt to your workflow

### 🎯 Goal Tracking
- **Create long-term goals** with target dates
- **Break goals into milestones** for better progress tracking
- **Visual progress bars** to see your advancement
- **Milestone completion** to celebrate small wins
- **Goal progress on home screen** for daily motivation

### 🏠 Home Dashboard
- **Today's focus section** showing your top tasks
- **Upcoming time blocks** for the day
- **Active goal progress** with visual indicators
- **Quick overview** of everything at a glance

### ⚙️ Settings & Preferences
- **Dark mode support** with automatic theme detection
- **Notification preferences** for reminders
- **Data management** options
- **App information** and version tracking

### 💝 Support & Donations
- **PayPal integration** for easy donations
- **Preset donation amounts** ($5, $10, $25, $50)
- **Custom donation input** for flexible contributions
- **Secure payment processing** through PayPal

## Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript 5.9
- **Styling**: NativeWind 4 (Tailwind CSS for React Native)
- **State Management**: React Context API + AsyncStorage
- **Navigation**: Expo Router 6
- **UI Components**: React Native with custom components
- **Icons**: Material Icons with SF Symbols mapping

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/productivity-hub.git
   cd productivity-hub
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in Expo Go**
   - Scan the QR code with your phone's camera
   - Or open Expo Go app and scan the QR code displayed in terminal
   - The app will load on your device

### Development

**Available Scripts:**

```bash
# Start development server
pnpm dev

# Run on iOS simulator
pnpm ios

# Run on Android emulator
pnpm android

# Run on web
pnpm web

# Type checking
pnpm check

# Linting
pnpm lint

# Format code
pnpm format

# Run tests
pnpm test
```

## Project Structure

```
productivity_app/
├── app/
│   ├── _layout.tsx           # Root layout with providers
│   └── (tabs)/
│       ├── _layout.tsx       # Tab navigation
│       ├── index.tsx         # Home screen
│       ├── tasks.tsx         # Tasks management
│       ├── schedule.tsx      # Time planning
│       ├── goals.tsx         # Goal tracking
│       ├── settings.tsx      # App settings
│       └── support.tsx       # Support & donations
├── components/
│   ├── screen-container.tsx  # SafeArea wrapper
│   ├── ui/
│   │   └── icon-symbol.tsx   # Icon mapping
│   └── modals/
│       ├── add-task-modal.tsx
│       ├── add-timeblock-modal.tsx
│       └── add-goal-modal.tsx
├── lib/
│   ├── types.ts              # TypeScript types
│   ├── task-context.tsx      # Task state management
│   ├── timeblock-context.tsx # Time block state management
│   ├── goal-context.tsx      # Goal state management
│   └── utils.ts              # Utility functions
├── hooks/
│   ├── use-colors.ts         # Theme colors hook
│   ├── use-color-scheme.ts   # Dark/light mode detection
│   └── use-auth.ts           # Authentication hook
├── assets/
│   └── images/               # App icons and splash
├── app.config.ts             # Expo configuration
├── tailwind.config.js        # Tailwind CSS config
└── theme.config.js           # Theme colors
```

## Data Storage

All data is stored locally on your device using **AsyncStorage**:

- **Tasks**: Stored with ID, title, priority, due date, and status
- **Time Blocks**: Stored with start/end times, reminders, and descriptions
- **Goals**: Stored with milestones, target dates, and progress tracking

Data persists across app sessions and is never sent to external servers (unless you implement cloud sync).

## Customization

### Theme Colors

Edit `theme.config.js` to customize the app's color scheme:

```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  surface: { light: '#f5f5f5', dark: '#1e2022' },
  // ... more colors
};
```

### App Branding

Update `app.config.ts` to change the app name and logo:

```typescript
const env = {
  appName: "Your App Name",
  appSlug: "your-app-slug",
  logoUrl: "https://your-logo-url.png",
  // ...
};
```

## Building for Production

### iOS

```bash
eas build --platform ios
```

### Android

```bash
eas build --platform android
```

### Web

```bash
pnpm build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, donations, or feature requests, please open an issue on GitHub or visit the Support tab in the app.

**PayPal**: [Donate here](https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=andrewgroz078@gmail.com&item_name=Productivity+Hub+Support)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Styled with [NativeWind](https://www.nativewind.dev/)
- Icons from [Material Icons](https://fonts.google.com/icons) and [SF Symbols](https://developer.apple.com/sf-symbols/)

## Roadmap

- [ ] Cloud synchronization across devices
- [ ] Push notifications for reminders
- [ ] Recurring tasks and goals
- [ ] Analytics and productivity insights
- [ ] Team collaboration features
- [ ] AI-powered task suggestions
- [ ] Calendar integration
- [ ] Export data to CSV/PDF

---

**Made with ❤️ by Andrew Groz**

For questions or feedback, feel free to reach out!
