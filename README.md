# WakeAI - Smart Alarm with AI Interaction

WakeAI is an intelligent alarm app that uses AI-powered video calls to ensure you actually wake up. Built with React Native, Expo, and LiveKit for real-time communication.

## Features

- **AI Wake-up Calls**: Interactive video calls with AI to get you out of bed
- **Smart Challenges**: Math problems, puzzles, and movement detection
- **Modern UI**: Beautiful design with Poppins font and smooth animations
- **Sleep Analytics**: Track your wake-up performance and patterns
- **Customizable Settings**: Personalize your wake-up experience

## Tech Stack

- **Frontend**: React Native with Expo
- **Real-time Communication**: LiveKit
- **Animations**: React Native Reanimated
- **UI Components**: Custom components with modern design
- **Fonts**: Poppins font family

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wakeai-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add font files**
   Create an `assets/fonts/` directory and add the Poppins font files:
   - `Poppins-Regular.ttf`
   - `Poppins-Medium.ttf`
   - `Poppins-SemiBold.ttf`
   - `Poppins-Bold.ttf`

4. **Start the development server**
   ```bash
   npm start
   ```

### Building for Development

Since LiveKit requires native code, you cannot use Expo Go. You need to create a development build:

```bash
# Install expo-dev-client
npm install expo-dev-client

# Create development build
expo install --fix
expo run:ios    # for iOS
expo run:android # for Android
```

## Project Structure

```
wakeai-app/
├── App.js                          # Main app entry point
├── src/
│   ├── components/
│   │   ├── ui/                     # Reusable UI components
│   │   │   ├── Card.js            # Modern card component
│   │   │   ├── Button.js          # Animated button component
│   │   │   ├── Slider.js          # Custom slider component
│   │   │   └── BottomSheet.js     # Bottom sheet modals
│   │   └── LiveKit/
│   │       └── WakeupRoom.js      # LiveKit room for wake-up calls
│   ├── screens/
│   │   ├── HomeScreen.js          # Main alarm interface
│   │   ├── AnalyticsScreen.js     # Sleep analytics
│   │   └── SettingsScreen.js      # App settings
│   └── constants/
│       └── theme.js               # Colors, fonts, and styling
├── assets/
│   └── fonts/                     # Poppins font files
└── package.json
```

## Brand Guidelines

### Colors
- **Primary**: `#FF6436` (Orange)
- **Secondary**: `#D5ECFA` (Light Blue)
- **Background**: `#FEFEFE` (Off White)
- **Surface**: `#F4F4F4` (Light Gray)
- **Dark**: `#191A1F` (Dark Gray/Black)

### Typography
- **Font Family**: Poppins
- **Weights**: Regular, Medium, SemiBold, Bold

## LiveKit Integration

The app uses LiveKit for real-time video calls during wake-up. Key components:

- **WakeupRoom**: Handles the LiveKit room connection
- **Video Tracks**: Displays user's camera feed
- **Audio Session**: Manages audio for wake-up calls

### Backend Requirements

You'll need a backend server to:
1. Generate LiveKit tokens
2. Manage AI participant logic
3. Handle wake-up scheduling

Example token generation endpoint needed:
```javascript
POST /api/livekit/token
{
  "roomName": "wake-up-session-123",
  "participantName": "user-456"
}
```

## Development Notes

### Important Setup Steps

1. **LiveKit Configuration**: Requires `expo-dev-client` for native code
2. **Font Loading**: Fonts are loaded asynchronously in App.js
3. **Animations**: Uses React Native Reanimated for smooth animations
4. **Navigation**: Bottom tab navigation with custom styling

### Known Limitations

- Requires development build (not compatible with Expo Go)
- Backend server needed for full functionality
- Font files must be added manually to assets

## Next Steps for MVP

1. **Backend Development**
   - Set up LiveKit token server
   - Implement AI participant logic
   - Create wake-up scheduling system

2. **Enhanced Features**
   - Motion detection algorithms
   - Advanced challenge types
   - Push notification integration

3. **Testing & Optimization**
   - Test wake-up call reliability
   - Optimize battery usage
   - Performance testing on devices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
