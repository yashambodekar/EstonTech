// ...existing code...
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ProductionRequest, Worker, Achievement } from '../types';
import {
  mockWorker,
  mockRequests,
  mockAchievements,
  mockCredentials,
} from '../data/mockdata';

type AppContextType = {
  worker: Worker | null;
  requests: ProductionRequest[];
  achievements: Achievement[];
  login: (id: string, password: string) => boolean;
  logout: () => void;
  acceptRequest: (requestId: string) => void;
  completeRequest: (requestId: string) => void;
  approveRequest: (requestId: string) => void;
  refreshRequests: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [requests, setRequests] = useState<ProductionRequest[]>(
    Array.isArray(mockRequests) ? [...mockRequests] : []
  );
  const [achievements, setAchievements] = useState<Achievement[]>(
    Array.isArray(mockAchievements) ? [...mockAchievements] : []
  );

  const login = (id: string, password: string) => {
    if (mockCredentials && id === mockCredentials.workerId && password === mockCredentials.password) {
      setWorker({ ...mockWorker });
      return true;
    }
    return false;
  };

  const logout = () => {
    setWorker(null);
  };

  const refreshRequests = () => {
    setRequests((prev) => [...prev]);
  };

  const acceptRequest = (requestId: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'accepted', acceptedAt: new Date() } : r))
    );
  };

const completeRequest = (requestId: string) => {
  setRequests((prev) => {
    const found = prev.find((r) => r.id === requestId);
    const updated = prev.map((r) =>
      r.id === requestId
        ? ({ ...r, status: 'completed' as const, completedAt: new Date() } as ProductionRequest)
        : r
    );

    if (found && found.points && found.points > 0) {
      setWorker((w) => {
        if (!w) return w;
        return { ...w, points: w.totalPoints + found.points };
      });
    }

    return updated;
  });
};

  const approveRequest = (requestId: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'approved', approvedAt: new Date() } : r))
    );
  };

  return (
    <AppContext.Provider
      value={{
        worker,
        requests,
        achievements,
        login,
        logout,
        acceptRequest,
        completeRequest,
        approveRequest,
        refreshRequests,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
// ...existing code...