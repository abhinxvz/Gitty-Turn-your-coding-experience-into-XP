import * as vscode from 'vscode';
import { ApiService } from '../services/ApiService';

export class AuthController {
    private apiService: ApiService;

    constructor() {
        this.apiService = new ApiService();
    }

    async login(): Promise<void> {
        try {
            const email = await vscode.window.showInputBox({
                prompt: 'Enter your email',
                placeHolder: 'Email'
            });

            if (!email) {
                return;
            }

            const password = await vscode.window.showInputBox({
                prompt: 'Enter your password',
                placeHolder: 'Password',
                password: true
            });

            if (!password) {
                return;
            }

            vscode.window.showInformationMessage('Logging in...');
            
            const { user, token } = await this.apiService.login(email, password);
            
            vscode.window.showInformationMessage(`Welcome back, ${user.username}! 🎉`);
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.error ||
                (typeof error.response?.data === 'string' ? error.response.data : undefined) ||
                error.message ||
                'Login failed';
            vscode.window.showErrorMessage(`Login failed: ${message}`);
        }
    }

    async register(): Promise<void> {
        try {
            const username = await vscode.window.showInputBox({
                prompt: 'Choose a username',
                placeHolder: 'Username'
            });

            if (!username) {
                return;
            }

            const email = await vscode.window.showInputBox({
                prompt: 'Enter your email',
                placeHolder: 'Email'
            });

            if (!email) {
                return;
            }

            const password = await vscode.window.showInputBox({
                prompt: 'Choose a password',
                placeHolder: 'Password',
                password: true
            });

            if (!password) {
                return;
            }

            vscode.window.showInformationMessage('Creating account...');
            
            const { user, token } = await this.apiService.register(username, email, password);
            
            vscode.window.showInformationMessage(`Account created successfully! Welcome, ${user.username}! 🎉`);
        } catch (error: any) {
            const message = error.response?.data?.message || error.message || 'Registration failed';
            vscode.window.showErrorMessage(`Registration failed: ${message}`);
        }
    }

    async logout(): Promise<void> {
        try {
            await this.apiService.logout();
            vscode.window.showInformationMessage('Logged out successfully! 👋');
        } catch (error: any) {
            vscode.window.showErrorMessage(`Logout failed: ${error.message}`);
        }
    }

    async checkAuthStatus(): Promise<void> {
        try {
            const config = vscode.workspace.getConfiguration('gitty');
            const token = config.get<string>('token', '');
            
            if (!token) {
                vscode.window.showWarningMessage('Not logged in. Use "Gitty: Login" to authenticate.');
                return;
            }

            const user = await this.apiService.getUserStats();
            vscode.window.showInformationMessage(`Logged in as: ${user.username} (Level ${user.level})`);
        } catch (error) {
            vscode.window.showWarningMessage('Authentication expired. Please login again.');
            await this.apiService.logout();
        }
    }
}