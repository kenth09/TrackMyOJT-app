# TrackMyOJT

## Overview
TrackMyOJT is an Android application designed to help students track their On-the-Job Training (OJT) hours and activities. It provides a convenient way to log daily shifts, monitor progress towards required hours, and generate reports.

## Features
- **Dashboard**: View real-time progress, total hours logged, and remaining hours.
- **Activity Logging**: Log daily activities, including start/end times, break durations, and task descriptions.
- **Profile Management**: Set up student profile, company details, and required OJT hours.
- **Reports**: Generate and view reports of logged activities.
- **Settings**:
    - Push Notifications & Reminders
    - Biometric/PIN Lock security
    - Dark Mode support
    - Backup & Restore data
- **Data Privacy**: All data is stored locally on the device.

## Technology Stack
- **Language**: Kotlin
- **UI Framework**: Jetpack Compose
- **Architecture**: MVVM (Model-View-ViewModel)
- **Database**: Room Database (SQLite)
- **Data Storage**: DataStore (Preferences)
- **Navigation**: Jetpack Navigation Compose

## Setup
1. Clone the repository.
2. Open the project in Android Studio.
3. Sync Gradle files.
4. Run the application on an emulator or physical device (Minimum SDK: 24).

## Usage
1. **Profile Setup**: Enter your name, school, course, company, and required hours on the Profile screen.
2. **Logging**: Use the "Log OJT Shift" feature to record your daily activities.
3. **Tracking**: Monitor your progress on the Dashboard.
4. **Reports**: View a summary of your activities in the Reports section.

## Disclaimer
This application is designed solely for personal time tracking. Users are responsible for ensuring that all recorded hours align with official institution records. Please cross-reference your logs with your supervisor regularly.
