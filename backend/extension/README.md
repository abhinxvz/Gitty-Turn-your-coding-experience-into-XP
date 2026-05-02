# Gitty VS Code Extension

Turn your coding into XP! Track your activity, earn achievements, and compete in coding battles.

## Quick Start - Testing Locally

### Windows
```bash
cd backend/extension
test-extension.bat
```

### Mac/Linux
```bash
cd backend/extension
chmod +x test-extension.sh
./test-extension.sh
```

### Manual Setup
```bash
cd backend/extension
npm install
npm run compile
code .
# Press F5 in VS Code
```

## Features

- 🎮 **XP System** - Earn XP for every line of code
- 📊 **Activity Tracking** - Track coding time, files edited, errors fixed
- 🏆 **Achievements** - Unlock badges and milestones
- 🔥 **Streak Tracking** - Maintain your coding streak
- ⚔️ **Battle Mode** - Compete with other developers
- 📈 **Session Summaries** - Beautiful end-of-session reports
- 🐛 **Error Tracking** - Track bugs found and fixed
- 🔍 **Debug Sessions** - Earn bonus XP for debugging

## Commands

- `Gitty: Start Tracking` - Begin tracking your activity
- `Gitty: Show Stats` - View your statistics
- `Gitty: Quick Menu` - Access all features quickly
- `Gitty: View Session Summary` - See current session details
- `Gitty: Join Battle` - Enter battle mode
- `Gitty: View Achievements` - Check your badges
- `Gitty: Check Streak` - View your coding streak

## Testing

See [TESTING.md](./TESTING.md) for comprehensive testing guide.

## Development

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes
npm run watch

# Run tests
npm test
```

## Configuration

Access settings via `Ctrl+,` and search for "Gitty":

- `gitty.apiUrl` - Backend API URL (default: http://localhost:3001/api)
- `gitty.autoStartTracking` - Auto-start tracking (default: true)
- `gitty.idleTimeout` - Idle timeout in seconds (default: 120)
- `gitty.showNotifications` - Show XP notifications (default: true)

## License

MIT
