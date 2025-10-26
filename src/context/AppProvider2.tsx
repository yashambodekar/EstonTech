// src/context/AppContext.tsx

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import axios from "axios";
import { ProductionRequest, Worker, Achievement } from "../types";

type AppContextType = {
  worker: Worker | null;
  requests: ProductionRequest[];
  achievements: Achievement[];
  login: (id: string, password: string) => Promise<boolean>;
  logout: () => void;
  acceptRequest: (requestId: string) => Promise<void>;
  completeRequest: (requestId: string) => Promise<void>;
  approveRequest: (requestId: string) => Promise<void>;
  refreshRequests: () => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [requests, setRequests] = useState<ProductionRequest[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000/api";

  // LOGIN
  const login = async (id: string, password: string): Promise<boolean> => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { id, password });
      setWorker(res.data.worker);
      await fetchInitialData(res.data.worker.id);
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };

  const logout = () => {
    setWorker(null);
    setRequests([]);
    setAchievements([]);
  };

  // Fetch all worker-related data
  const fetchInitialData = async (workerId: string) => {
    try {
      const [reqRes, achRes] = await Promise.all([
        axios.get(`${API_URL}/requests/worker/${workerId}`),
        axios.get(`${API_URL}/achievements/${workerId}`),
      ]);

      setRequests(reqRes.data.requests);
      setAchievements(achRes.data.achievements);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  // Refresh Requests
  const refreshRequests = async () => {
    if (!worker) return;
    try {
      const res = await axios.get(`${API_URL}/requests/worker/${worker.id}`);
      setRequests(res.data.requests);
    } catch (err) {
      console.error("Error refreshing requests:", err);
    }
  };

  // Accept Request
  const acceptRequest = async (requestId: string) => {
    try {
      await axios.patch(`${API_URL}/requests/${requestId}/accept`);
      await refreshRequests();
    } catch (err) {
      console.error("Accept failed:", err);
    }
  };

  // Complete Request
  const completeRequest = async (requestId: string) => {
    try {
      await axios.patch(`${API_URL}/requests/${requestId}/complete`);
      await refreshRequests();
    } catch (err) {
      console.error("Complete failed:", err);
    }
  };

  // Approve Request
  const approveRequest = async (requestId: string) => {
    try {
      await axios.patch(`${API_URL}/requests/${requestId}/approve`);
      await refreshRequests();
    } catch (err) {
      console.error("Approve failed:", err);
    }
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
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
