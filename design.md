# Personal Productivity Hub - Design Document

## Overview

A comprehensive mobile app that helps users manage their daily tasks, plan their time effectively, and track progress toward their goals. The app combines three core functionalities into an intuitive, unified experience that feels like a first-party iOS app.

## Design Philosophy

- **Mobile-first**: Optimized for portrait orientation (9:16) and one-handed usage
- **iOS-native feel**: Follows Apple Human Interface Guidelines (HIG) with clean typography, intuitive navigation, and subtle interactions
- **Minimal cognitive load**: Users can quickly capture tasks, view their day, and track progress without friction
- **Consistent visual language**: Unified color scheme, spacing, and interaction patterns across all screens

## Screen List

### Core Screens

1. **Home / Today Screen** - Dashboard showing today's tasks, time blocks, and goal progress
2. **Tasks Screen** - Comprehensive task management with filtering and organization
3. **Schedule Screen** - Daily/weekly time planning with time blocks and reminders
4. **Goals Screen** - Goal creation, tracking, and milestone visualization
5. **Settings Screen** - App preferences, theme, and notifications

### Modal Screens

6. **Add/Edit Task Modal** - Quick task creation with title, description, priority, due date
7. **Add/Edit Time Block Modal** - Schedule time blocks with start/end times and reminders
8. **Add/Edit Goal Modal** - Goal setup with target date and milestone tracking
9. **Task Detail Modal** - View and edit task details, add notes, mark complete

## Primary Content and Functionality

### Home / Today Screen

**Content:**
- Welcome header with current date and weather-inspired greeting
- "Today's Focus" section: 3-5 most important tasks for today
- "Time Blocks" section: Today's scheduled time blocks in chronological order
- "Goal Progress" section: Quick view of active goals with progress bars
- Quick action button: "Add Task" floating action button

**Functionality:**
- Tap task to mark complete/incomplete
- Swipe task to delete or reschedule
- Tap time block to view/edit details
- Tap goal to view detailed progress
- Navigate to other screens via tab bar

### Tasks Screen

**Content:**
- Segmented control: "All", "Today", "Overdue", "Completed"
- Task list with:
  - Task title
  - Priority indicator (color-coded dot)
  - Due date badge
  - Completion checkbox
- Search bar to filter tasks
- "Add Task" button

**Functionality:**
- Tap task to open detail modal
- Swipe to complete/delete
- Filter by date range or priority
- Search by title or description
- Drag to reorder (optional, depends on complexity)

### Schedule Screen

**Content:**
- Calendar picker (current week view)
- Time grid showing:
  - Hour markers (6 AM - 10 PM)
  - Scheduled time blocks
  - Free time slots
- "Add Time Block" button
- Upcoming reminders section below calendar

**Functionality:**
- Tap empty slot to create time block
- Tap time block to view/edit
- Swipe to delete time block
- Toggle reminders on/off
- View time block details (duration, notes, associated task)

### Goals Screen

**Content:**
- Active goals list with:
  - Goal title
  - Target date
  - Progress bar (percentage complete)
  - Milestone count
- Completed goals section (collapsed by default)
- "Add Goal" button

**Functionality:**
- Tap goal to view details and milestones
- Edit goal details
- Add/complete milestones
- Archive completed goals
- View goal statistics (days remaining, progress trend)

### Settings Screen

**Content:**
- Theme toggle (Light/Dark/Auto)
- Notification preferences
- Reminder time settings
- About section
- Data management (export, clear all)

**Functionality:**
- Toggle dark mode
- Enable/disable notifications
- Set default reminder times
- View app version and credits

## Key User Flows

### Flow 1: Capture a Task

1. User taps "Add Task" button on Home or Tasks screen
2. Add Task modal appears with focus on title input
3. User enters task title, optional description, priority, due date
4. User taps "Save"
5. Task appears in task list and on Home screen if due today
6. Confirmation haptic feedback

### Flow 2: Plan Tomorrow

1. User navigates to Schedule screen
2. User taps on a time slot (e.g., 9:00 AM)
3. Add Time Block modal appears
4. User enters activity name, duration, and optional reminder
5. User taps "Save"
6. Time block appears on calendar
7. Reminder notification set for specified time

### Flow 3: Create and Track a Goal

1. User navigates to Goals screen
2. User taps "Add Goal"
3. Add Goal modal appears
4. User enters goal title, target date, and initial milestones
5. User taps "Create"
6. Goal appears on Goals screen with 0% progress
7. User can add/complete milestones to track progress
8. Progress bar updates as milestones are completed

### Flow 4: Complete a Task

1. User sees task in Home or Tasks screen
2. User taps checkbox to mark complete
3. Task moves to completed section (visual feedback)
4. Success haptic feedback
5. Completion recorded with timestamp
6. Task counts toward goal progress (if linked)

## Color Choices

### Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | #0a7ea4 | Accent, buttons, active states |
| **Success** | #22C55E | Completed tasks, goal milestones |
| **Warning** | #F59E0B | Overdue tasks, upcoming deadlines |
| **Error** | #EF4444 | High priority, destructive actions |

### Semantic Colors

| Color | Light | Dark | Usage |
|-------|-------|------|-------|
| **Background** | #ffffff | #151718 | Screen backgrounds |
| **Surface** | #f5f5f5 | #1e2022 | Cards, modals, elevated surfaces |
| **Foreground** | #11181C | #ECEDEE | Primary text |
| **Muted** | #687076 | #9BA1A6 | Secondary text, hints |
| **Border** | #E5E7EB | #334155 | Dividers, borders |

### Priority Indicators

- **High**: #EF4444 (Red)
- **Medium**: #F59E0B (Amber)
- **Low**: #0a7ea4 (Blue)

## Navigation Structure

### Tab Bar (Bottom)

1. **Home** - Today's overview (default tab)
2. **Tasks** - Task management
3. **Schedule** - Time planning
4. **Goals** - Goal tracking
5. **Settings** - App preferences

### Navigation Patterns

- Tab bar always visible (except in modals)
- Modals appear full-screen with dismiss button
- Back navigation via gesture or button
- No nested navigation within tabs (flat structure)

## Typography

- **Display**: SF Pro Display / System Font, 32pt, Bold (headers)
- **Title**: SF Pro Display / System Font, 20pt, Semibold (section titles)
- **Body**: SF Pro Text / System Font, 16pt, Regular (main content)
- **Caption**: SF Pro Text / System Font, 12pt, Regular (secondary info)
- **Line Height**: 1.4-1.6× font size for readability

## Spacing & Layout

- **Padding**: 16pt standard, 12pt compact sections
- **Gap between sections**: 24pt
- **Corner radius**: 12pt for cards, 8pt for buttons
- **Safe area**: Respected on all screens (notch, home indicator)

## Interaction Patterns

### Haptic Feedback

- **Light impact**: Task completion, button tap
- **Medium impact**: Goal milestone completion
- **Success notification**: Goal created, task added
- **Error notification**: Validation failures, delete warnings

### Animations

- **Subtle transitions**: 200-300ms for screen transitions
- **Press feedback**: 80ms scale animation (0.97×)
- **Progress updates**: 400ms for progress bar animations
- **List updates**: 150ms for item additions/removals

## Accessibility

- **Minimum touch target**: 44pt × 44pt
- **Color contrast**: WCAG AA compliant (4.5:1 for text)
- **Font sizes**: Minimum 16pt for body text
- **VoiceOver support**: All interactive elements labeled
- **Dark mode**: Full support with proper contrast

## Data Persistence

- **Local storage**: AsyncStorage for tasks, time blocks, goals
- **No cloud sync**: All data stored locally on device
- **Backup**: Export data as JSON (future feature)

## Success Metrics

- Users can add a task in < 10 seconds
- Users can view today's schedule at a glance
- Users can track goal progress visually
- All core flows complete without friction
- App feels responsive and native
