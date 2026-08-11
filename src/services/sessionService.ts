// Session Tracking Service for Real Active Session IDs
// Tracks active browser session IDs across tabs and windows using BroadcastChannel & LocalStorage heartbeats

const SESSION_STORAGE_KEY = 'sunrise_cyber_cafe_session_id';
const ACTIVE_SESSIONS_KEY = 'sunrise_cyber_cafe_active_sessions_v2';
const BROADCAST_CHANNEL_NAME = 'sunrise_cyber_cafe_session_channel';

// Generate or retrieve session ID for this browser tab/session
export function getOrCreateSessionId(): string {
  let sessionId = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (!sessionId) {
    const randomHex = Math.random().toString(36).substring(2, 9);
    sessionId = `sess_${Date.now()}_${randomHex}`;
    sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
  }
  return sessionId;
}

export type ActiveSessionsCallback = (count: number, sessionIds: string[]) => void;

class SessionTracker {
  private sessionId: string;
  private channel: BroadcastChannel | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private callbacks: Set<ActiveSessionsCallback> = new Set();
  private currentActiveSessions: string[] = [];

  constructor() {
    this.sessionId = getOrCreateSessionId();
    this.initChannel();
    this.startHeartbeat();
    this.registerWindowListeners();
  }

  private initChannel() {
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        this.channel.onmessage = (event) => {
          if (event.data?.type === 'PING_SESSION') {
            this.sendHeartbeat();
          } else if (event.data?.type === 'SESSION_UPDATE') {
            this.updateActiveSessions();
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel error:', e);
      }
    }
  }

  private registerWindowListeners() {
    const handleUnload = () => {
      this.removeCurrentSession();
    };

    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('unload', handleUnload);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.sendHeartbeat();
      }
    });
  }

  private sendHeartbeat() {
    try {
      const now = Date.now();
      const raw = localStorage.getItem(ACTIVE_SESSIONS_KEY);
      let sessionsMap: Record<string, number> = {};

      if (raw) {
        try {
          sessionsMap = JSON.parse(raw);
        } catch (e) {}
      }

      // Refresh this session's timestamp
      sessionsMap[this.sessionId] = now;

      // Clean up stale sessions (> 8 seconds without heartbeat)
      const STALE_THRESHOLD = 8000;
      const updatedMap: Record<string, number> = {};
      Object.keys(sessionsMap).forEach((id) => {
        if (now - sessionsMap[id] < STALE_THRESHOLD) {
          updatedMap[id] = sessionsMap[id];
        }
      });

      localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(updatedMap));

      // Broadcast update event
      if (this.channel) {
        this.channel.postMessage({ type: 'SESSION_UPDATE', sender: this.sessionId });
      }

      this.notifyListeners(Object.keys(updatedMap));
    } catch (e) {
      console.warn('Session heartbeat error:', e);
    }
  }

  private removeCurrentSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSIONS_KEY);
      if (raw) {
        const sessionsMap: Record<string, number> = JSON.parse(raw);
        delete sessionsMap[this.sessionId];
        localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(sessionsMap));
      }
      if (this.channel) {
        this.channel.postMessage({ type: 'SESSION_UPDATE', sender: this.sessionId });
      }
    } catch (e) {}
  }

  private updateActiveSessions() {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSIONS_KEY);
      if (raw) {
        const sessionsMap: Record<string, number> = JSON.parse(raw);
        const now = Date.now();
        const activeIds = Object.keys(sessionsMap).filter((id) => now - sessionsMap[id] < 8000);
        this.notifyListeners(activeIds);
      }
    } catch (e) {}
  }

  private startHeartbeat() {
    this.sendHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      this.sendHeartbeat();
    }, 2500);
  }

  private notifyListeners(activeIds: string[]) {
    // Ensure current session is counted
    if (!activeIds.includes(this.sessionId)) {
      activeIds.push(this.sessionId);
    }
    this.currentActiveSessions = activeIds;
    const count = activeIds.length;
    this.callbacks.forEach((cb) => cb(count, activeIds));
  }

  public subscribe(callback: ActiveSessionsCallback): () => void {
    this.callbacks.add(callback);
    // Immediately invoke callback with current count
    callback(this.currentActiveSessions.length || 1, this.currentActiveSessions);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  public getSessionId(): string {
    return this.sessionId;
  }
}

export const sessionTracker = new SessionTracker();
