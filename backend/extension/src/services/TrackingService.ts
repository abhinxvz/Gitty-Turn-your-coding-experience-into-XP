import * as vscode from 'vscode';
import { ApiService } from './ApiService';

interface TrackingStats {
    xp: number;
    activeTime: number;
    linesAdded: number;
    linesDeleted: number;
    filesEdited: number;
    errorCount: number;
    errorsFixed: number;
}

interface SessionMetrics {
    totalActiveTime: number;
    idleTime: number;
    peakFocusStart: number;
    peakFocusEnd: number;
    peakFocusDuration: number;
    errorsFaced: number;
    errorsFixed: number;
    fastestFixTime: number;
    longestStuckTime: number;
    mostEditedFile: string;
    mostEditedFileCount: number;
    productivityScore: number;
    focusWindows: Array<{ start: number; end: number; duration: number }>;
    errorEvents: Array<{ timestamp: number; file: string; fixed?: number; fixTime?: number }>;
    fileEditCounts: Map<string, number>;
    currentStuckStart: number | null;
    lastErrorTime: number | null;
}

export class TrackingService {
    private tracking: boolean = false;
    private lastActivityTime: number = Date.now();
    private sessionStartTime: number = Date.now();
    private stats: TrackingStats = {
        xp: 0,
        activeTime: 0,
        linesAdded: 0,
        linesDeleted: 0,
        filesEdited: 0,
        errorCount: 0,
        errorsFixed: 0
    };
    
    private sessionMetrics: SessionMetrics = {
        totalActiveTime: 0,
        idleTime: 0,
        peakFocusStart: 0,
        peakFocusEnd: 0,
        peakFocusDuration: 0,
        errorsFaced: 0,
        errorsFixed: 0,
        fastestFixTime: Infinity,
        longestStuckTime: 0,
        mostEditedFile: '',
        mostEditedFileCount: 0,
        productivityScore: 0,
        focusWindows: [],
        errorEvents: [],
        fileEditCounts: new Map(),
        currentStuckStart: null,
        lastErrorTime: null
    };
    
    private activityTimer: NodeJS.Timeout | null = null;
    private syncTimer: NodeJS.Timeout | null = null;
    private idleThreshold: number = 120000; // 2 minutes
    private previousDiagnostics: Map<string, number> = new Map();
    private currentFocusStart: number | null = null;
    private isCurrentlyFocused: boolean = false;
    private syncInProgress: boolean = false;
    private lastSyncedStatsSnapshot: TrackingStats = {
        xp: 0,
        activeTime: 0,
        linesAdded: 0,
        linesDeleted: 0,
        filesEdited: 0,
        errorCount: 0,
        errorsFixed: 0
    };

    constructor(private context: vscode.ExtensionContext) {
        this.loadStats();
    }

    async startTracking() {
        if (this.tracking) return;
        
        this.tracking = true;
        this.sessionStartTime = Date.now();
        this.lastActivityTime = Date.now();
        this.resetSessionMetrics();
        this.lastSyncedStatsSnapshot = this.cloneStats(this.stats);
        
        // Create API session
        try {
            const apiService = new (await import('./ApiService')).ApiService();
            const isAuthenticated = await apiService.isAuthenticated();
            if (isAuthenticated) {
                const session = await apiService.createSession();
                await this.context.globalState.update('currentSessionId', session.id);
            } else {
                await this.context.globalState.update('currentSessionId', undefined);
            }
        } catch (error) {
            console.error('Failed to create API session:', error);
        }
        
        // Start activity timer
        this.activityTimer = setInterval(() => {
            this.checkActivity();
        }, 10000); // Check every 10 seconds

        // Push progress updates so dashboard can refresh during active sessions.
        this.syncTimer = setInterval(() => {
            this.syncSessionProgress();
        }, 15000);
        
        vscode.window.showInformationMessage('🎮 Gitty tracking started! Let\'s earn some XP!');
    }

    async stopTracking() {
        this.tracking = false;
        if (this.activityTimer) {
            clearInterval(this.activityTimer);
            this.activityTimer = null;
        }
        if (this.syncTimer) {
            clearInterval(this.syncTimer);
            this.syncTimer = null;
        }
        
        this.endCurrentFocusWindow();
        this.calculateProductivityScore();
        
        // End API session
        try {
            const apiService = new (await import('./ApiService')).ApiService();
            const sessionId = this.context.globalState.get<string>('currentSessionId');
            const isAuthenticated = await apiService.isAuthenticated();

            // Flush unsynced progress before ending the session.
            await this.syncSessionProgress();
            
            if (sessionId && isAuthenticated) {
                const metrics = this.getSessionMetrics();
                await apiService.endSession(sessionId, {
                    totalActiveTime: metrics.totalActiveTime,
                    idleTime: metrics.idleTime,
                    peakFocusStart: metrics.peakFocusStart ? new Date(metrics.peakFocusStart) : undefined,
                    peakFocusEnd: metrics.peakFocusEnd ? new Date(metrics.peakFocusEnd) : undefined,
                    peakFocusDuration: metrics.peakFocusDuration,
                    errorsFaced: metrics.errorsFaced,
                    errorsFixed: metrics.errorsFixed,
                    fastestFixTime: metrics.fastestFixTime === Infinity ? undefined : metrics.fastestFixTime,
                    longestStuckTime: metrics.longestStuckTime,
                    mostEditedFile: metrics.mostEditedFile,
                    mostEditedFileCount: metrics.mostEditedFileCount,
                    productivityScore: metrics.productivityScore,
                    totalXpEarned: this.stats.xp,
                    totalLinesAdded: this.stats.linesAdded,
                    totalLinesDeleted: this.stats.linesDeleted,
                    filesEditedCount: this.stats.filesEdited
                });
            }

            await this.context.globalState.update('currentSessionId', undefined);
        } catch (error) {
            console.error('Failed to end API session:', error);
        }
        
        this.saveStats();
        
        vscode.window.showInformationMessage('📊 Gitty tracking stopped. Session data saved!');
    }

    isTracking(): boolean {
        return this.tracking;
    }

    getCurrentStats(): TrackingStats {
        return { ...this.stats };
    }

    getSessionMetrics(): SessionMetrics {
        // Update most edited file
        let maxEdits = 0;
        let mostEditedFile = '';
        this.sessionMetrics.fileEditCounts.forEach((count, file) => {
            if (count > maxEdits) {
                maxEdits = count;
                mostEditedFile = file;
            }
        });
        
        return {
            ...this.sessionMetrics,
            mostEditedFile,
            mostEditedFileCount: maxEdits,
            totalActiveTime: this.stats.activeTime
        };
    }

    private resetSessionMetrics() {
        this.sessionMetrics = {
            totalActiveTime: 0,
            idleTime: 0,
            peakFocusStart: 0,
            peakFocusEnd: 0,
            peakFocusDuration: 0,
            errorsFaced: 0,
            errorsFixed: 0,
            fastestFixTime: Infinity,
            longestStuckTime: 0,
            mostEditedFile: '',
            mostEditedFileCount: 0,
            productivityScore: 0,
            focusWindows: [],
            errorEvents: [],
            fileEditCounts: new Map(),
            currentStuckStart: null,
            lastErrorTime: null
        };
    }

    private checkActivity() {
        if (!this.tracking) return;

        const now = Date.now();
        const timeSinceLastActivity = now - this.lastActivityTime;

        // If not idle, increment active time and manage focus windows
        if (timeSinceLastActivity < this.idleThreshold) {
            this.stats.activeTime += 10; // 10 seconds
            this.stats.xp += 1; // 1 XP per 10 seconds of active coding
            this.sessionMetrics.totalActiveTime += 10;
            
            // Start focus window if not already focused
            if (!this.isCurrentlyFocused) {
                this.startFocusWindow(now);
            }
        } else {
            // User is idle
            this.sessionMetrics.idleTime += 10;
            
            // End focus window if currently focused
            if (this.isCurrentlyFocused) {
                this.endCurrentFocusWindow();
            }
        }
    }

    private startFocusWindow(timestamp: number) {
        this.isCurrentlyFocused = true;
        this.currentFocusStart = timestamp;
        
        // End any stuck period
        if (this.sessionMetrics.currentStuckStart) {
            const stuckDuration = timestamp - this.sessionMetrics.currentStuckStart;
            if (stuckDuration > this.sessionMetrics.longestStuckTime) {
                this.sessionMetrics.longestStuckTime = stuckDuration;
            }
            this.sessionMetrics.currentStuckStart = null;
        }
    }

    private endCurrentFocusWindow() {
        if (!this.isCurrentlyFocused || !this.currentFocusStart) return;
        
        const now = Date.now();
        const duration = now - this.currentFocusStart;
        
        this.sessionMetrics.focusWindows.push({
            start: this.currentFocusStart,
            end: now,
            duration
        });
        
        // Update peak focus window
        if (duration > this.sessionMetrics.peakFocusDuration) {
            this.sessionMetrics.peakFocusDuration = duration;
            this.sessionMetrics.peakFocusStart = this.currentFocusStart;
            this.sessionMetrics.peakFocusEnd = now;
        }
        
        this.isCurrentlyFocused = false;
        this.currentFocusStart = null;
        
        // Start stuck period if no activity
        this.sessionMetrics.currentStuckStart = now;
    }

    trackFileEdit(document: vscode.TextDocument, changes: readonly vscode.TextDocumentContentChangeEvent[]) {
        if (!this.tracking) return;

        this.lastActivityTime = Date.now();
        
        // Track file edit counts
        const fileName = document.fileName;
        const currentCount = this.sessionMetrics.fileEditCounts.get(fileName) || 0;
        this.sessionMetrics.fileEditCounts.set(fileName, currentCount + 1);
        
        let linesAdded = 0;
        let linesDeleted = 0;

        changes.forEach(change => {
            const newLines = change.text.split('\n').length - 1;
            const oldLines = change.range.end.line - change.range.start.line;
            
            if (newLines > oldLines) {
                linesAdded += (newLines - oldLines);
            } else if (oldLines > newLines) {
                linesDeleted += (oldLines - newLines);
            }
        });

        this.stats.linesAdded += linesAdded;
        this.stats.linesDeleted += linesDeleted;
        this.stats.xp += (linesAdded * 2); // 2 XP per line added
        
        // Restart focus window if needed
        if (!this.isCurrentlyFocused) {
            this.startFocusWindow(this.lastActivityTime);
        }
    }

    trackFileSave(document: vscode.TextDocument) {
        if (!this.tracking) return;

        this.lastActivityTime = Date.now();
        this.stats.filesEdited++;
        this.stats.xp += 5; // 5 XP per file save

        // Push save events quickly so dashboard reflects progress sooner.
        this.syncSessionProgress();
    }

    trackDebugStart(session: vscode.DebugSession) {
        if (!this.tracking) return;

        this.lastActivityTime = Date.now();
        this.stats.xp += 10; // 10 XP for starting debug session
    }

    trackDebugEnd(session: vscode.DebugSession) {
        if (!this.tracking) return;

        this.stats.xp += 15; // 15 XP for completing debug session
    }

    trackTerminalOpen(terminal: vscode.Terminal) {
        if (!this.tracking) return;

        this.lastActivityTime = Date.now();
        this.stats.xp += 3; // 3 XP for terminal usage
    }

    trackDiagnostics(event: vscode.DiagnosticChangeEvent) {
        if (!this.tracking) return;

        const now = Date.now();

        event.uris.forEach(uri => {
            const diagnostics = vscode.languages.getDiagnostics(uri);
            const errorCount = diagnostics.filter(d => d.severity === vscode.DiagnosticSeverity.Error).length;
            
            const previousCount = this.previousDiagnostics.get(uri.toString()) || 0;
            
            if (errorCount > previousCount) {
                // New errors appeared
                const newErrors = errorCount - previousCount;
                this.stats.errorCount += newErrors;
                this.sessionMetrics.errorsFaced += newErrors;
                
                // Record error event
                this.sessionMetrics.errorEvents.push({
                    timestamp: now,
                    file: uri.fsPath
                });
                
                this.sessionMetrics.lastErrorTime = now;
                
                // Start stuck period if not already stuck
                if (!this.sessionMetrics.currentStuckStart) {
                    this.sessionMetrics.currentStuckStart = now;
                }
                
            } else if (errorCount < previousCount) {
                // Errors were fixed
                const fixed = previousCount - errorCount;
                this.stats.errorsFixed += fixed;
                this.sessionMetrics.errorsFixed += fixed;
                this.stats.xp += (fixed * 20); // 20 XP per error fixed
                
                // Calculate fix time if we have a last error time
                if (this.sessionMetrics.lastErrorTime) {
                    const fixTime = now - this.sessionMetrics.lastErrorTime;
                    if (fixTime < this.sessionMetrics.fastestFixTime) {
                        this.sessionMetrics.fastestFixTime = fixTime;
                    }
                    
                    // Update error event with fix info
                    const lastErrorEvent = this.sessionMetrics.errorEvents
                        .filter(e => e.file === uri.fsPath && !e.fixed)
                        .pop();
                    if (lastErrorEvent) {
                        lastErrorEvent.fixed = now;
                        lastErrorEvent.fixTime = fixTime;
                    }
                }
                
                // End stuck period
                if (this.sessionMetrics.currentStuckStart) {
                    const stuckDuration = now - this.sessionMetrics.currentStuckStart;
                    if (stuckDuration > this.sessionMetrics.longestStuckTime) {
                        this.sessionMetrics.longestStuckTime = stuckDuration;
                    }
                    this.sessionMetrics.currentStuckStart = null;
                }
            }
            
            this.previousDiagnostics.set(uri.toString(), errorCount);
        });
    }

    trackEditorChange(editor: vscode.TextEditor) {
        if (!this.tracking) return;

        this.lastActivityTime = Date.now();
    }

    trackWindowFocus(focused: boolean) {
        if (!this.tracking) return;

        if (focused) {
            this.lastActivityTime = Date.now();
            if (!this.isCurrentlyFocused) {
                this.startFocusWindow(Date.now());
            }
        } else {
            if (this.isCurrentlyFocused) {
                this.endCurrentFocusWindow();
            }
        }
    }

    private calculateProductivityScore(): number {
        const metrics = this.sessionMetrics;
        
        // Base score components (0-100)
        let score = 0;
        
        // Focus component (40 points max)
        const totalSessionTime = Date.now() - this.sessionStartTime;
        const focusRatio = metrics.totalActiveTime / totalSessionTime;
        const focusScore = Math.min(40, focusRatio * 40);
        score += focusScore;
        
        // Error resolution component (30 points max)
        let errorScore = 0;
        if (metrics.errorsFaced > 0) {
            const resolutionRatio = metrics.errorsFixed / metrics.errorsFaced;
            errorScore = resolutionRatio * 30;
            
            // Bonus for fast fixes
            if (metrics.fastestFixTime < 300000) { // Less than 5 minutes
                errorScore += 5;
            }
        } else {
            errorScore = 25; // Bonus for error-free session
        }
        score += errorScore;
        
        // Momentum component (30 points max)
        let momentumScore = 0;
        if (metrics.focusWindows.length > 0) {
            const avgFocusWindow = metrics.focusWindows.reduce((sum, w) => sum + w.duration, 0) / metrics.focusWindows.length;
            momentumScore = Math.min(30, (avgFocusWindow / 1800000) * 30); // 30 min = max score
        }
        score += momentumScore;
        
        this.sessionMetrics.productivityScore = Math.round(Math.min(100, score));
        return this.sessionMetrics.productivityScore;
    }

    formatTime(milliseconds: number): string {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m`;
        } else if (minutes > 0) {
            return `${minutes}m`;
        } else {
            return `${seconds}s`;
        }
    }

    formatTimeOfDay(timestamp: number): string {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    }

    getSessionSummary(): string {
        const metrics = this.getSessionMetrics();
        const stats = this.getCurrentStats();
        
        let summary = `📊 **Session Summary**\n\n`;
        
        // Total active time
        summary += `⏱️ **Total Active Time:** ${this.formatTime(metrics.totalActiveTime * 1000)}\n`;
        summary += `   Active coding only (idle time excluded)\n\n`;
        
        // Peak focus window
        if (metrics.peakFocusDuration > 0) {
            const startTime = this.formatTimeOfDay(metrics.peakFocusStart);
            const endTime = this.formatTimeOfDay(metrics.peakFocusEnd);
            summary += `🎯 **Peak Focus:** ${startTime} – ${endTime}\n`;
            summary += `   Highest sustained productivity window\n\n`;
        }
        
        // Errors
        summary += `❌ **Errors Faced:** ${metrics.errorsFaced}\n`;
        summary += `   Build/test/debug errors captured in session\n\n`;
        
        // Fastest fix
        if (metrics.fastestFixTime < Infinity) {
            summary += `⚡ **Fastest Fix:** ${this.formatTime(metrics.fastestFixTime)}\n`;
            summary += `   Quickest error resolution time\n\n`;
        }
        
        // Longest stuck time
        if (metrics.longestStuckTime > 0) {
            summary += `🔄 **Longest Stuck Time:** ${this.formatTime(metrics.longestStuckTime)}\n`;
            summary += `   Longest uninterrupted blocked period\n\n`;
        }
        
        // Most edited file
        if (metrics.mostEditedFile) {
            const fileName = metrics.mostEditedFile.split(/[/\\]/).pop() || metrics.mostEditedFile;
            summary += `📝 **Most Edited File:** ${fileName}\n`;
            summary += `   Highest edit frequency in this session\n\n`;
        }
        
        // Productivity score
        summary += `🏆 **Productivity Score:** ${metrics.productivityScore} / 100\n`;
        summary += `   Weighted score from focus, fixes, and momentum\n\n`;
        
        // Additional stats
        summary += `📈 **Additional Stats:**\n`;
        summary += `   • Lines Added: ${stats.linesAdded}\n`;
        summary += `   • Lines Deleted: ${stats.linesDeleted}\n`;
        summary += `   • Files Edited: ${stats.filesEdited}\n`;
        summary += `   • XP Earned: ${stats.xp}\n`;
        summary += `   • Errors Fixed: ${stats.errorsFixed}\n`;
        
        return summary;
    }

    private async saveStats() {
        await this.context.globalState.update('trackingStats', this.stats);
    }

    private cloneStats(stats: TrackingStats): TrackingStats {
        return {
            xp: stats.xp,
            activeTime: stats.activeTime,
            linesAdded: stats.linesAdded,
            linesDeleted: stats.linesDeleted,
            filesEdited: stats.filesEdited,
            errorCount: stats.errorCount,
            errorsFixed: stats.errorsFixed
        };
    }

    private getStatsDelta(current: TrackingStats, previous: TrackingStats): TrackingStats {
        return {
            xp: Math.max(0, current.xp - previous.xp),
            activeTime: Math.max(0, current.activeTime - previous.activeTime),
            linesAdded: Math.max(0, current.linesAdded - previous.linesAdded),
            linesDeleted: Math.max(0, current.linesDeleted - previous.linesDeleted),
            filesEdited: Math.max(0, current.filesEdited - previous.filesEdited),
            errorCount: Math.max(0, current.errorCount - previous.errorCount),
            errorsFixed: Math.max(0, current.errorsFixed - previous.errorsFixed)
        };
    }

    private async syncSessionProgress() {
        if (this.syncInProgress) {
            return;
        }

        this.syncInProgress = true;

        try {
            const apiService = new (await import('./ApiService')).ApiService();
            const isAuthenticated = await apiService.isAuthenticated();

            if (!isAuthenticated) {
                return;
            }

            let currentSessionId = this.context.globalState.get<string>('currentSessionId');

            // If tracking started before login, create the session once auth becomes valid.
            if (!currentSessionId) {
                try {
                    const session = await apiService.createSession();
                    currentSessionId = session.id;
                    await this.context.globalState.update('currentSessionId', currentSessionId);
                } catch (error) {
                    console.error('Failed to create session during progress sync:', error);
                    return;
                }
            }

            const delta = this.getStatsDelta(this.stats, this.lastSyncedStatsSnapshot);
            const hasChanges = delta.activeTime > 0 || delta.linesAdded > 0 || delta.linesDeleted > 0 || delta.xp > 0;

            if (!hasChanges) {
                return;
            }

            await apiService.syncActivity({
                duration: delta.activeTime,
                linesAdded: delta.linesAdded,
                linesDeleted: delta.linesDeleted,
                xpEarned: delta.xp,
                language: 'multiple',
                fileName: 'session-progress',
                sessionId: currentSessionId
            });

            this.lastSyncedStatsSnapshot = this.cloneStats(this.stats);
        } catch (error) {
            console.error('Failed to sync session progress:', error);
        } finally {
            this.syncInProgress = false;
        }
    }

    private async loadStats() {
        const saved = this.context.globalState.get<TrackingStats>('trackingStats');
        if (saved) {
            this.stats = saved;
        }
    }

    resetStats() {
        this.stats = {
            xp: 0,
            activeTime: 0,
            linesAdded: 0,
            linesDeleted: 0,
            filesEdited: 0,
            errorCount: 0,
            errorsFixed: 0
        };
        this.saveStats();
    }
}
