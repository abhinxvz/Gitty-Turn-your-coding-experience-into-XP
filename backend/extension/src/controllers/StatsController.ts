 import * as vscode from 'vscode';
import { ApiService } from '../services/ApiService';
import { StatsView } from '../views/StatsView';

export class StatsController {
    private apiService: ApiService;
    private statsView: StatsView;

    constructor(private context: vscode.ExtensionContext) {
        this.apiService = new ApiService();
        this.statsView = new StatsView(context);
    }

    private async requireAuthenticated(message: string = 'Please login to continue.'): Promise<boolean> {
        const isAuthenticated = await this.apiService.isAuthenticated();
        if (!isAuthenticated) {
            vscode.window.showWarningMessage(message);
            return false;
        }
        return true;
    }

    private getDashboardBaseUrl(): string {
        const dashboardUrl = vscode.workspace.getConfiguration('gitty').get('dashboardUrl', 'http://localhost:3000');
        return dashboardUrl.replace(/\/$/, '');
    }

    async showStats(): Promise<void> {
        try {
            if (!(await this.requireAuthenticated('Please login to view your stats.'))) {
                return;
            }

            const stats = await this.apiService.getUserStats();
            this.statsView.render(stats);
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to load stats: ${error}`);
        }
    }

    openDashboard(): void {
        this.statsView.openDashboard();
    }

    async viewAchievements(): Promise<void> {
        try {
            vscode.window.showInformationMessage('🏆 Opening achievements...');
            
            const dashboardBaseUrl = this.getDashboardBaseUrl();
            vscode.env.openExternal(vscode.Uri.parse(`${dashboardBaseUrl}/dashboard/achievements`));
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to view achievements: ${error}`);
        }
    }

    async checkStreak(): Promise<void> {
        try {
            if (!(await this.requireAuthenticated('Please login to view your streak.'))) {
                return;
            }

            // Get streak from API stats
            const stats = await this.apiService.getActivityStats();
            const streak = stats?.streak || this.context.globalState.get('gitty.streak', 0);
            
            vscode.window.showInformationMessage(`🔥 Current Streak: ${streak} days! Keep coding to maintain it!`);
        } catch (error) {
            // Fallback to local storage if API fails
            const streak = this.context.globalState.get('gitty.streak', 0);
            vscode.window.showInformationMessage(`🔥 Current Streak: ${streak} days! Keep coding to maintain it!`);
        }
    }

    async checkApiConnection(): Promise<void> {
        try {
            const isConnected = await this.apiService.checkConnection();
            if (isConnected) {
                vscode.window.showInformationMessage('✅ Connected to Gitty API');
            } else {
                vscode.window.showWarningMessage('⚠️ Cannot connect to Gitty API. Check if the server is running on port 3001.');
            }
        } catch (error) {
            vscode.window.showErrorMessage(`API connection failed: ${error}`);
        }
    }
}
