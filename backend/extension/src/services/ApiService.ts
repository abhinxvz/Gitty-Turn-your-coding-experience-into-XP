import axios, { AxiosInstance } from 'axios';
import * as vscode from 'vscode';
import { Activity } from '../models/Activity';
import { Battle } from '../models/Battle';
import { User } from '../models/User';

export class ApiService {
    private client: AxiosInstance;
    private static readonly SILENT_AUTH_HEADER = 'X-Gitty-Silent-Auth-Check';
    private static readonly SILENT_REQUEST_HEADER = 'X-Gitty-Silent-Request';
    private static readonly PUBLIC_AUTH_ROUTES = ['/users/login', '/users/register'];
    private static lastAuthErrorAt: number = 0;

    constructor() {
        const config = vscode.workspace.getConfiguration('gitty');
        const apiUrl = config.get<string>('apiUrl', 'http://localhost:3001/api');
        const token = this.getToken();

        this.client = axios.create({
            baseURL: apiUrl,
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                'Content-Type': 'application/json'
            },
            timeout: 10000 // 10 second timeout
        });

        // Always resolve the newest auth token before each request.
        this.client.interceptors.request.use((requestConfig) => {
            const requestUrl = String(requestConfig.url || '');
            const isPublicAuthRequest = ApiService.PUBLIC_AUTH_ROUTES.some((route) => requestUrl.includes(route));

            if (isPublicAuthRequest) {
                if (requestConfig.headers?.Authorization) {
                    delete requestConfig.headers.Authorization;
                }
                return requestConfig;
            }

            const latestToken = this.getToken();

            if (latestToken) {
                requestConfig.headers.Authorization = `Bearer ${latestToken}`;
            } else if (requestConfig.headers?.Authorization) {
                delete requestConfig.headers.Authorization;
            }

            return requestConfig;
        });

        // Add response interceptor for better error handling
        this.client.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    const isSilentAuthCheck = error.config?.headers?.[ApiService.SILENT_AUTH_HEADER] === '1';
                    const isSilentRequest = error.config?.headers?.[ApiService.SILENT_REQUEST_HEADER] === '1';
                    const shouldSuppressAuthUI = isSilentAuthCheck || isSilentRequest;

                    if (!shouldSuppressAuthUI) {
                        const now = Date.now();
                        const recentlyNotified = now - ApiService.lastAuthErrorAt < 5000;
                        if (!recentlyNotified) {
                            vscode.window.showErrorMessage('Authentication failed. Please login again.');
                            ApiService.lastAuthErrorAt = now;
                        }
                        // Clear invalid token only for explicit user-triggered requests.
                        vscode.workspace.getConfiguration('gitty').update('token', '', vscode.ConfigurationTarget.Global);
                    }
                } else if (error.code === 'ECONNREFUSED') {
                    vscode.window.showErrorMessage('Cannot connect to Gitty API. Make sure the server is running on port 3001.');
                }
                return Promise.reject(error);
            }
        );
    }

    private getToken(): string {
        const storedToken = vscode.workspace.getConfiguration('gitty').get<string>('token', '');
        const normalizedToken = storedToken.replace(/^Bearer\s+/i, '').trim();
        return normalizedToken;
    }

    hasToken(): boolean {
        return !!this.getToken();
    }

    async isAuthenticated(): Promise<boolean> {
        try {
            await this.client.get('/users/me', {
                headers: {
                    [ApiService.SILENT_AUTH_HEADER]: '1'
                }
            });
            return true;
        } catch {
            return false;
        }
    }

    async submitActivity(activity: Activity): Promise<Activity> {
        const response = await this.client.post('/activities', activity);
        return response.data;
    }

    async syncActivity(data: {
        duration: number;
        linesAdded: number;
        linesDeleted: number;
        xpEarned: number;
        language: string;
        fileName: string;
        sessionId?: string;
    }): Promise<void> {
        try {
            await this.client.post('/activities', {
                timestamp: new Date().toISOString(),
                duration: data.duration,
                linesAdded: data.linesAdded,
                linesDeleted: data.linesDeleted,
                language: data.language,
                fileName: data.fileName,
                xpEarned: data.xpEarned,
                sessionId: data.sessionId
            }, {
                headers: {
                    [ApiService.SILENT_REQUEST_HEADER]: '1'
                }
            });
        } catch (error) {
            console.error('Failed to sync activity:', error);
            // Don't throw - allow offline usage
        }
    }

    async getUserStats(): Promise<User> {
        const response = await this.client.get('/users/me');
        return response.data;
    }

    async joinBattle(battleId: string | null): Promise<Battle> {
        const response = await this.client.post('/battles/join', { battleId });
        return response.data;
    }

    async login(email: string, password: string): Promise<{ user: User; token: string }> {
        const response = await this.client.post('/users/login', { email, password });
        const { user, token } = response.data;
        
        // Store token in VS Code settings
        const config = vscode.workspace.getConfiguration('gitty');
        await config.update('token', token, vscode.ConfigurationTarget.Global);
        
        // Update authorization header for future requests
        this.client.defaults.headers['Authorization'] = `Bearer ${token}`;
        
        return { user, token };
    }

    async register(username: string, email: string, password: string): Promise<{ user: User; token: string }> {
        const response = await this.client.post('/users/register', { username, email, password });
        const { user, token } = response.data;
        
        // Store token in VS Code settings
        const config = vscode.workspace.getConfiguration('gitty');
        await config.update('token', token, vscode.ConfigurationTarget.Global);
        
        // Update authorization header for future requests
        this.client.defaults.headers['Authorization'] = `Bearer ${token}`;
        
        return { user, token };
    }

    async logout(): Promise<void> {
        const config = vscode.workspace.getConfiguration('gitty');
        await config.update('token', '', vscode.ConfigurationTarget.Global);
        this.client.defaults.headers['Authorization'] = '';
    }

    async getActiveBattles(): Promise<Battle[]> {
        const response = await this.client.get('/battles/active');
        return response.data;
    }

    async createBattle(): Promise<Battle> {
        const response = await this.client.post('/battles');
        return response.data;
    }

    async getBattleDetails(battleId: string): Promise<Battle> {
        const response = await this.client.get(`/battles/${battleId}`);
        return response.data;
    }

    async getActivityStats(): Promise<any> {
        const response = await this.client.get('/activities/stats');
        return response.data;
    }

    async getLeaderboard(): Promise<User[]> {
        const response = await this.client.get('/users/leaderboard');
        return response.data;
    }

    async checkConnection(): Promise<boolean> {
        try {
            await this.client.get('/status');
            return true;
        } catch (error) {
            return false;
        }
    }

    // Session management methods
    async createSession(): Promise<any> {
        const response = await this.client.post('/sessions', undefined, {
            headers: {
                [ApiService.SILENT_REQUEST_HEADER]: '1'
            }
        });
        return response.data;
    }

    async endSession(sessionId: string, sessionData: any): Promise<any> {
        const response = await this.client.post(`/sessions/${sessionId}/end`, sessionData, {
            headers: {
                [ApiService.SILENT_REQUEST_HEADER]: '1'
            }
        });
        return response.data;
    }

    async getActiveSession(): Promise<any> {
        const response = await this.client.get('/sessions/active');
        return response.data.activeSession;
    }

    async getSessionStats(days: number = 30): Promise<any> {
        const response = await this.client.get(`/sessions/stats?days=${days}`);
        return response.data;
    }

    async getWeeklySessionData(): Promise<any> {
        const response = await this.client.get('/sessions/weekly');
        return response.data;
    }

    async getSessions(limit: number = 20): Promise<any> {
        const response = await this.client.get(`/sessions?limit=${limit}`);
        return response.data;
    }
}
