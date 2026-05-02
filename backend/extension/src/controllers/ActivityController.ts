import * as vscode from 'vscode';
import { TrackingService } from '../services/TrackingService';

export class ActivityController {
    constructor(
        private context: vscode.ExtensionContext,
        private trackingService: TrackingService
    ) {}

    async startTracking(): Promise<void> {
        try {
            await this.trackingService.startTracking();
            vscode.window.showInformationMessage('🎮 Gitty: Tracking started!');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to start tracking: ${error}`);
        }
    }

    async stopTracking(): Promise<void> {
        try {
            await this.trackingService.stopTracking();
            const stats = this.trackingService.getCurrentStats();
            vscode.window.showInformationMessage(`⏹️ Tracking stopped! Total XP: ${stats.xp}`);
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to stop tracking: ${error}`);
        }
    }

    async pauseTracking(): Promise<void> {
        try {
            await this.trackingService.stopTracking();
            vscode.window.showInformationMessage('⏸️ Gitty: Tracking paused');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to pause tracking: ${error}`);
        }
    }

    async login(): Promise<void> {
        const token = await vscode.window.showInputBox({
            prompt: 'Enter your Gitty authentication token',
            password: true,
            placeHolder: 'Your auth token from dashboard'
        });

        if (token) {
            await this.context.globalState.update('gitty.token', token);
            vscode.window.showInformationMessage('✅ Successfully logged in to Gitty!');
        }
    }

    async logout(): Promise<void> {
        await this.context.globalState.update('gitty.token', undefined);
        this.trackingService.stopTracking();
        vscode.window.showInformationMessage('👋 Logged out from Gitty');
    }
}
