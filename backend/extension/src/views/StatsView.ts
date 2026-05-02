import * as vscode from 'vscode';
import { User, UserModel } from '../models/User';

export class StatsView {
    constructor(private context: vscode.ExtensionContext) {}

    render(user: User): void {
        const panel = vscode.window.createWebviewPanel(
            'gittyStats',
            'Gitty Stats',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getHtmlContent(user);
    }

    openDashboard(): void {
        const config = vscode.workspace.getConfiguration('gitty');
        const configuredUrl = config.get<string>('dashboardUrl', 'http://localhost:3000');
        const baseUrl = configuredUrl.replace(/\/$/, '');
        vscode.env.openExternal(vscode.Uri.parse(`${baseUrl}/dashboard`));
    }

    private getHtmlContent(user: User): string {
        const nextLevelXP = UserModel.xpForNextLevel(user.level);
        const progress = (user.totalXP / nextLevelXP) * 100;

        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .stat { margin: 15px 0; }
        .progress-bar { width: 100%; height: 20px; background: #ddd; border-radius: 10px; }
        .progress-fill { height: 100%; background: #4CAF50; border-radius: 10px; }
    </style>
</head>
<body>
    <h1>Your Stats</h1>
    <div class="stat"><strong>Username:</strong> ${user.username}</div>
    <div class="stat"><strong>Level:</strong> ${user.level}</div>
    <div class="stat"><strong>Total XP:</strong> ${user.totalXP}</div>
    <div class="stat"><strong>Streak:</strong> ${user.streak} days</div>
    <div class="stat">
        <strong>Progress to Level ${user.level + 1}:</strong>
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
    </div>
</body>
</html>`;
    }
}
