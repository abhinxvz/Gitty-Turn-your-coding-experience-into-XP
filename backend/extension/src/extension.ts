import * as vscode from 'vscode';
import { ActivityController } from './controllers/ActivityController';
import { BattleController } from './controllers/BattleController';
import { StatsController } from './controllers/StatsController';
import { SessionController } from './controllers/SessionController';
import { AuthController } from './controllers/AuthController';
import { TrackingService } from './services/TrackingService';

let statusBarItem: vscode.StatusBarItem;
let sessionController: SessionController;

export function activate(context: vscode.ExtensionContext) {
    console.log('🎮 Gitty extension is now active!');

    // Initialize controllers
    const trackingService = new TrackingService(context);
    const activityController = new ActivityController(context, trackingService);
    const battleController = new BattleController(context);
    const statsController = new StatsController(context);
    const authController = new AuthController();
    sessionController = new SessionController(context, trackingService);

    // Create status bar item
    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.command = 'gitty.showQuickMenu';
    statusBarItem.text = '$(pulse) Gitty: 0 XP';
    statusBarItem.tooltip = 'Click to open Gitty menu';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // Update status bar periodically
    const statusBarInterval = setInterval(() => {
        updateStatusBar(trackingService);
    }, 5000);

    context.subscriptions.push({
        dispose: () => clearInterval(statusBarInterval)
    });

    // Register all commands
    context.subscriptions.push(
        // Core tracking
        vscode.commands.registerCommand('gitty.startTracking', () => activityController.startTracking()),
        vscode.commands.registerCommand('gitty.stopTracking', () => activityController.stopTracking()),
        vscode.commands.registerCommand('gitty.pauseTracking', () => activityController.pauseTracking()),
        
        // Stats & Dashboard
        vscode.commands.registerCommand('gitty.showStats', () => statsController.showStats()),
        vscode.commands.registerCommand('gitty.openDashboard', () => statsController.openDashboard()),
        vscode.commands.registerCommand('gitty.showQuickMenu', () => showQuickMenu(context)),
        
        // Battle System
        vscode.commands.registerCommand('gitty.joinBattle', () => battleController.joinBattle()),
        vscode.commands.registerCommand('gitty.createBattle', () => battleController.createBattle()),
        vscode.commands.registerCommand('gitty.viewActiveBattles', () => battleController.viewActiveBattles()),
        
        // Session Management
        vscode.commands.registerCommand('gitty.startSession', () => sessionController.startSession()),
        vscode.commands.registerCommand('gitty.endSession', () => sessionController.endSession()),
        vscode.commands.registerCommand('gitty.viewSessionSummary', () => sessionController.viewSessionSummary()),
        vscode.commands.registerCommand('gitty.viewSessionHistory', () => showSessionHistory(sessionController)),
        vscode.commands.registerCommand('gitty.clearSessionHistory', () => sessionController.clearSessionHistory()),
        
        // Achievements & Streaks
        vscode.commands.registerCommand('gitty.viewAchievements', () => statsController.viewAchievements()),
        vscode.commands.registerCommand('gitty.checkStreak', () => statsController.checkStreak()),
        
        // Settings & Auth
        vscode.commands.registerCommand('gitty.configure', () => openSettings()),
        vscode.commands.registerCommand('gitty.login', () => authController.login()),
        vscode.commands.registerCommand('gitty.logout', () => authController.logout()),
        vscode.commands.registerCommand('gitty.register', () => authController.register()),
        vscode.commands.registerCommand('gitty.checkAuth', () => authController.checkAuthStatus()),
        vscode.commands.registerCommand('gitty.checkConnection', () => statsController.checkApiConnection())
    );

    // Auto-start tracking if configured
    const config = vscode.workspace.getConfiguration('gitty');
    if (config.get('autoStartTracking', true)) {
        activityController.startTracking();
    }

    // Show welcome message for first-time users
    const hasShownWelcome = context.globalState.get('hasShownWelcome', false);
    if (!hasShownWelcome) {
        showWelcomeMessage(context);
        context.globalState.update('hasShownWelcome', true);
    }

    // Register event listeners for advanced tracking
    registerAdvancedTracking(context, trackingService);
}

function updateStatusBar(trackingService: TrackingService) {
    const stats = trackingService.getCurrentStats();
    const isTracking = trackingService.isTracking();
    
    if (isTracking) {
        statusBarItem.text = `$(pulse) Gitty: ${stats.xp} XP | ${formatTime(stats.activeTime)}`;
        statusBarItem.backgroundColor = undefined;
    } else {
        statusBarItem.text = `$(circle-slash) Gitty: Paused`;
        statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
    }
}

function formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
}

async function showQuickMenu(context: vscode.ExtensionContext) {
    const items: vscode.QuickPickItem[] = [
        {
            label: '$(dashboard) Open Dashboard',
            description: 'View your stats and progress',
            detail: 'Open Gitty web dashboard'
        },
        {
            label: '$(graph) View Stats',
            description: 'See your coding statistics',
            detail: 'Display detailed analytics'
        },
        {
            label: '$(trophy) View Achievements',
            description: 'Check your badges and milestones',
            detail: 'See what you\'ve unlocked'
        },
        {
            label: '$(flame) Check Streak',
            description: 'View your current coding streak',
            detail: 'Keep the momentum going!'
        },
        {
            label: '$(rocket) Join Battle',
            description: 'Compete in coding challenges',
            detail: 'Test your skills against others'
        },
        {
            label: '$(clock) Session Summary',
            description: 'View current session stats',
            detail: 'See your progress today'
        },
        {
            label: '$(history) Session History',
            description: 'View past session data',
            detail: 'Analyze your coding patterns'
        },
        {
            label: '$(person) Login',
            description: 'Authenticate with Gitty',
            detail: 'Connect to sync your progress'
        },
        {
            label: '$(account) Register',
            description: 'Create a new Gitty account',
            detail: 'Join the coding community'
        },
        {
            label: '$(pulse) Check Connection',
            description: 'Test API connection',
            detail: 'Verify server connectivity'
        },
        {
            label: '$(gear) Settings',
            description: 'Configure Gitty',
            detail: 'Customize your experience'
        }
    ];

    const selected = await vscode.window.showQuickPick(items, {
        placeHolder: 'What would you like to do?',
        matchOnDescription: true,
        matchOnDetail: true
    });

    if (selected) {
        switch (selected.label) {
            case '$(dashboard) Open Dashboard':
                vscode.commands.executeCommand('gitty.openDashboard');
                break;
            case '$(graph) View Stats':
                vscode.commands.executeCommand('gitty.showStats');
                break;
            case '$(trophy) View Achievements':
                vscode.commands.executeCommand('gitty.viewAchievements');
                break;
            case '$(flame) Check Streak':
                vscode.commands.executeCommand('gitty.checkStreak');
                break;
            case '$(rocket) Join Battle':
                vscode.commands.executeCommand('gitty.joinBattle');
                break;
            case '$(clock) Session Summary':
                vscode.commands.executeCommand('gitty.viewSessionSummary');
                break;
            case '$(history) Session History':
                vscode.commands.executeCommand('gitty.viewSessionHistory');
                break;
            case '$(person) Login':
                vscode.commands.executeCommand('gitty.login');
                break;
            case '$(account) Register':
                vscode.commands.executeCommand('gitty.register');
                break;
            case '$(pulse) Check Connection':
                vscode.commands.executeCommand('gitty.checkConnection');
                break;
            case '$(gear) Settings':
                vscode.commands.executeCommand('gitty.configure');
                break;
        }
    }
}

function registerAdvancedTracking(context: vscode.ExtensionContext, trackingService: TrackingService) {
    // Track file edits
    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument((event) => {
            if (event.document.uri.scheme === 'file') {
                trackingService.trackFileEdit(event.document, event.contentChanges);
            }
        })
    );

    // Track file saves
    context.subscriptions.push(
        vscode.workspace.onDidSaveTextDocument((document) => {
            trackingService.trackFileSave(document);
        })
    );

    // Track debugging sessions
    context.subscriptions.push(
        vscode.debug.onDidStartDebugSession((session) => {
            trackingService.trackDebugStart(session);
        }),
        vscode.debug.onDidTerminateDebugSession((session) => {
            trackingService.trackDebugEnd(session);
        })
    );

    // Track terminal usage
    context.subscriptions.push(
        vscode.window.onDidOpenTerminal((terminal) => {
            trackingService.trackTerminalOpen(terminal);
        })
    );

    // Track diagnostics (errors/warnings)
    context.subscriptions.push(
        vscode.languages.onDidChangeDiagnostics((event) => {
            trackingService.trackDiagnostics(event);
        })
    );

    // Track active editor changes
    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor((editor) => {
            if (editor) {
                trackingService.trackEditorChange(editor);
            }
        })
    );

    // Track window focus
    context.subscriptions.push(
        vscode.window.onDidChangeWindowState((state) => {
            trackingService.trackWindowFocus(state.focused);
        })
    );
}

async function showWelcomeMessage(context: vscode.ExtensionContext) {
    const action = await vscode.window.showInformationMessage(
        '🎮 Welcome to Gitty! Turn your coding into XP and compete with others.',
        'Get Started',
        'Open Dashboard',
        'Later'
    );

    if (action === 'Get Started') {
        vscode.commands.executeCommand('gitty.checkAuth');
    } else if (action === 'Open Dashboard') {
        vscode.commands.executeCommand('gitty.openDashboard');
    }
}

function openSettings() {
    vscode.commands.executeCommand('workbench.action.openSettings', 'gitty');
}

async function showSessionHistory(sessionController: SessionController) {
    const history = await sessionController.getSessionHistory();
    
    if (history.length === 0) {
        vscode.window.showInformationMessage('No session history available. Start coding to build your history!');
        return;
    }

    const panel = vscode.window.createWebviewPanel(
        'gittySessionHistory',
        'Session History',
        vscode.ViewColumn.One,
        { enableScripts: true }
    );

    panel.webview.html = getSessionHistoryHTML(history);
}

function getSessionHistoryHTML(history: any[]): string {
    const historyItems = history.slice(-10).reverse().map((session, index) => {
        const date = new Date(session.timestamp);
        const duration = Math.floor(session.duration / 60); // Convert to minutes
        const score = session.metrics?.productivityScore || 0;
        
        return `
            <div class="session-item">
                <div class="session-header">
                    <span class="session-date">${date.toLocaleDateString()}</span>
                    <span class="session-score">${score}/100</span>
                </div>
                <div class="session-stats">
                    <span>⏱️ ${duration}m</span>
                    <span>📝 ${session.stats.linesAdded} lines</span>
                    <span>🐛 ${session.stats.errorsFixed} fixes</span>
                    <span>💎 ${session.stats.xp} XP</span>
                </div>
            </div>
        `;
    }).join('');

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    margin: 0;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border-radius: 20px;
                    padding: 30px;
                    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
                }
                h1 {
                    text-align: center;
                    margin-bottom: 30px;
                    font-size: 2.5em;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                .session-item {
                    background: rgba(255, 255, 255, 0.15);
                    border-radius: 15px;
                    padding: 20px;
                    margin-bottom: 15px;
                    transition: transform 0.3s;
                }
                .session-item:hover {
                    transform: translateY(-2px);
                }
                .session-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }
                .session-date {
                    font-weight: bold;
                    font-size: 1.1em;
                }
                .session-score {
                    background: linear-gradient(90deg, #4ade80, #22c55e);
                    padding: 5px 15px;
                    border-radius: 20px;
                    font-weight: bold;
                }
                .session-stats {
                    display: flex;
                    gap: 20px;
                    flex-wrap: wrap;
                }
                .session-stats span {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 5px 10px;
                    border-radius: 10px;
                    font-size: 0.9em;
                }
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    opacity: 0.8;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📊 Session History</h1>
                ${historyItems}
                <div class="footer">
                    <p>Showing last 10 sessions</p>
                </div>
            </div>
        </body>
        </html>
    `;
}

export function deactivate() {
    console.log('👋 Gitty extension is now deactivated');
    
    // End current session
    if (sessionController) {
        sessionController.endSession();
    }
    
    // Clean up status bar
    if (statusBarItem) {
        statusBarItem.dispose();
    }
}
