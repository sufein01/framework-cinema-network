"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  initialApplications,
  initialNotifications,
} from "@/data/mockData";
import type {
  Application,
  ApplicationStatus,
  NotificationItem,
  Role,
  ToastMessage,
} from "@/types";

const STORAGE_KEY = "framework_demo_state_v1";

interface PersistedState {
  role: Role;
  shortlistedDemoIds: string[];
  passedDemoIds: string[];
  savedScriptIds: string[];
  applications: Application[];
  notifications: NotificationItem[];
}

const defaultState: PersistedState = {
  role: "producer",
  shortlistedDemoIds: ["demo-2"],
  passedDemoIds: [],
  savedScriptIds: ["script-1"],
  applications: initialApplications,
  notifications: initialNotifications,
};

interface AppContextValue extends PersistedState {
  hydrated: boolean;
  toasts: ToastMessage[];
  setRole: (role: Role) => void;
  toggleShortlistDemo: (demoId: string, creatorName: string) => void;
  passDemo: (demoId: string) => void;
  restorePassedDemos: () => void;
  toggleSaveScript: (scriptId: string, title: string) => void;
  addApplication: (application: Application) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  markAllNotificationsRead: () => void;
  pushToast: (text: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadInitialState(): PersistedState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      role:
        parsed.role === "graduate" || parsed.role === "producer"
          ? parsed.role
          : defaultState.role,
      shortlistedDemoIds: Array.isArray(parsed.shortlistedDemoIds)
        ? parsed.shortlistedDemoIds
        : defaultState.shortlistedDemoIds,
      passedDemoIds: Array.isArray(parsed.passedDemoIds)
        ? parsed.passedDemoIds
        : defaultState.passedDemoIds,
      savedScriptIds: Array.isArray(parsed.savedScriptIds)
        ? parsed.savedScriptIds
        : defaultState.savedScriptIds,
      applications: Array.isArray(parsed.applications)
        ? parsed.applications
        : defaultState.applications,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : defaultState.notifications,
    };
  } catch {
    return defaultState;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Important: keep the initial render identical on server and client to avoid hydration mismatches.
  const [state, setState] = useState<PersistedState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    // Load persisted demo state after mount (client-only).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount hydration from localStorage
    setState(loadInitialState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or private-mode errors.
    }
  }, [state, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage["tone"] = "success") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const setRole = useCallback(
    (role: Role) => {
      setState((prev) => ({ ...prev, role }));
      pushToast(
        role === "producer"
          ? "Switched to the Producer experience."
          : "Switched to the Cinema Graduate experience.",
        "info"
      );
    },
    [pushToast]
  );

  const toggleShortlistDemo = useCallback(
    (demoId: string, creatorName: string) => {
      const exists = state.shortlistedDemoIds.includes(demoId);
      setState((prev) => ({
        ...prev,
        shortlistedDemoIds: exists
          ? prev.shortlistedDemoIds.filter((id) => id !== demoId)
          : [...prev.shortlistedDemoIds, demoId],
      }));
      pushToast(
        exists
          ? `${creatorName} removed from your shortlist.`
          : `${creatorName} added to your shortlist.`,
        exists ? "neutral" : "success"
      );
    },
    [state.shortlistedDemoIds, pushToast]
  );

  const passDemo = useCallback(
    (demoId: string) => {
      setState((prev) =>
        prev.passedDemoIds.includes(demoId)
          ? prev
          : { ...prev, passedDemoIds: [...prev.passedDemoIds, demoId] }
      );
      pushToast("Demo passed. You can restore hidden demos anytime.", "neutral");
    },
    [pushToast]
  );

  const restorePassedDemos = useCallback(() => {
    setState((prev) => ({ ...prev, passedDemoIds: [] }));
    pushToast("All demos restored to the feed.", "info");
  }, [pushToast]);

  const toggleSaveScript = useCallback(
    (scriptId: string, title: string) => {
      const exists = state.savedScriptIds.includes(scriptId);
      setState((prev) => ({
        ...prev,
        savedScriptIds: exists
          ? prev.savedScriptIds.filter((id) => id !== scriptId)
          : [...prev.savedScriptIds, scriptId],
      }));
      pushToast(
        exists ? `Removed “${title}” from saved projects.` : `Saved “${title}” to your slate.`,
        exists ? "neutral" : "success"
      );
    },
    [state.savedScriptIds, pushToast]
  );

  const addApplication = useCallback(
    (application: Application) => {
      setState((prev) => ({
        ...prev,
        applications: [application, ...prev.applications],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: "Pitch sent successfully",
            body: `Your application for ${application.projectTitle} is now on its way to ${application.recipientName}.`,
            time: "Just now",
            read: false,
            kind: "application",
          },
          ...prev.notifications,
        ],
      }));
      pushToast("Your pitch has been sent successfully.", "success");
    },
    [pushToast]
  );

  const updateApplicationStatus = useCallback(
    (id: string, status: ApplicationStatus) => {
      setState((prev) => {
        const target = prev.applications.find((a) => a.id === id);
        const notifications =
          status === "Interested" && target
            ? [
                {
                  id: `notif-${Date.now()}`,
                  title: "Invitation to a quick call",
                  body: `${target.recipientName} is interested in ${target.graduateName}'s pitch for ${target.projectTitle}.`,
                  time: "Just now",
                  read: false,
                  kind: "invitation" as const,
                },
                ...prev.notifications,
              ]
            : prev.notifications;
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status,
                  responseNote:
                    status === "Interested"
                      ? "Invited to a quick 15-minute call. Awaiting confirmation."
                      : status === "Shortlisted"
                      ? "Shortlisted for this production."
                      : status === "Pass"
                      ? "Not selected for this round."
                      : a.responseNote,
                }
              : a
          ),
          notifications,
        };
      });
    },
    []
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(defaultState);
    pushToast("Demo data restored to its original state.", "info");
  }, [pushToast]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        hydrated,
        toasts,
        setRole,
        toggleShortlistDemo,
        passDemo,
        restorePassedDemos,
        toggleSaveScript,
        addApplication,
        updateApplicationStatus,
        markAllNotificationsRead,
        pushToast,
        dismissToast,
        resetDemo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
