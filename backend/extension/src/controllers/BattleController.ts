import * as vscode from 'vscode';
import { ApiService } from '../services/ApiService';

export class BattleController {
    private apiService: ApiService;

    constructor(private context: vscode.ExtensionContext) {
        this.apiService = new ApiService();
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

    async joinBattle(): Promise<void> {
        try {
            if (!(await this.requireAuthenticated('Please login to join a battle.'))) {
                return;
            }

            const battleId = await vscode.window.showInputBox({
                prompt: 'Enter Battle ID or leave empty to create new battle',
                placeHolder: 'Battle ID'
            });

            if (battleId === undefined) return;

            vscode.window.showInformationMessage(`⚔️ Joining battle...`);
            
            // Open battle in browser
            const dashboardBaseUrl = this.getDashboardBaseUrl();
            vscode.env.openExternal(vscode.Uri.parse(`${dashboardBaseUrl}/dashboard/battle`));
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to join battle: ${error}`);
        }
    }

    async createBattle(): Promise<void> {
        try {
            if (!(await this.requireAuthenticated('Please login to create a battle.'))) {
                return;
            }

            const difficulty = await vscode.window.showQuickPick(
                ['EASY', 'MEDIUM', 'HARD'],
                { placeHolder: 'Select battle difficulty' }
            );

            if (!difficulty) return;

            vscode.window.showInformationMessage(`🎮 Creating ${difficulty} battle...`);
            
            // Open battle creation in browser
            const dashboardBaseUrl = this.getDashboardBaseUrl();
            vscode.env.openExternal(vscode.Uri.parse(`${dashboardBaseUrl}/dashboard/battle?difficulty=${difficulty}`));
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to create battle: ${error}`);
        }
    }

    async viewActiveBattles(): Promise<void> {
        try {
            if (!(await this.requireAuthenticated('Please login to view active battles.'))) {
                return;
            }

            vscode.window.showInformationMessage('🔍 Opening active battles...');
            
            const dashboardBaseUrl = this.getDashboardBaseUrl();
            vscode.env.openExternal(vscode.Uri.parse(`${dashboardBaseUrl}/dashboard/battle`));
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to view battles: ${error}`);
        }
    }
}
