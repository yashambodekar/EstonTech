"use client"

import { useMemo, useState } from "react"
import { SafeAreaView, ScrollView, View, Text, Pressable } from "react-native"
import { useApp } from "../../src/context/AppProvider"
import { RequestCard } from "../../src/components/RequestCard"
import { RequestDetailsDialog } from "../../src/components/RequestDetailsDialog"
import { Feather, FontAwesome5 } from "@expo/vector-icons"

export default function DashboardScreen() {
  const { worker, requests, acceptRequest, completeRequest, approveRequest } = useApp()
  const [filter, setFilter] = useState<"pending" | "in-progress" | "completed" | "approved">("pending")
  const [selected, setSelected] = useState<string | null>(null)

  const pending = useMemo(() => requests.filter((r) => r.status === "pending"), [requests])
  const inProgress = useMemo(
    () => requests.filter((r) => r.status === "accepted" || r.status === "in-progress"),
    [requests],
  )
  const completed = useMemo(() => requests.filter((r) => r.status === "completed"), [requests])
  const approved = useMemo(() => requests.filter((r) => r.status === "approved"), [requests])

  const stats = [
    {
      title: "Pending",
      value: pending.length,
      icon: <Feather name="clock" size={16} color="#f59e0b" />,
      color: "from-amber-500/20 to-amber-600/20",
    },
    {
      title: "In Progress",
      value: inProgress.length,
      icon: <Feather name="refresh-ccw" size={16} color="#3b82f6" />,
      color: "from-blue-500/20 to-blue-600/20",
    },
    {
      title: "Completed",
      value: worker?.tasksCompleted ?? 0,
      icon: <Feather name="check-circle" size={16} color="#10b981" />,
      color: "from-emerald-500/20 to-emerald-600/20",
    },
    {
      title: "Points",
      value: worker?.totalPoints ?? 0,
      icon: <FontAwesome5 name="gem" size={14} color="#06b6d4" />,
      color: "from-cyan-500/20 to-cyan-600/20",
    },
  ]

  const activeList =
    filter === "pending"
      ? pending
      : filter === "in-progress"
        ? inProgress
        : filter === "completed"
          ? completed
          : approved

  if (!worker) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-900">
        <Text className="text-base text-slate-400">No worker logged in.</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-900 px-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 160 }} className="pt-6">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-white">Dashboard</Text>
          <Text className="text-sm text-slate-400 mt-1">Welcome back, {worker.name}</Text>
        </View>

        <View className="flex-row flex-wrap gap-3 mb-8">
          {stats.map((s) => (
            <View
              key={s.title}
              className={`bg-gradient-to-br ${s.color} rounded-xl p-4 border border-slate-700 flex-1 min-w-[48%]`}
            >
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-xs text-slate-400">{s.title}</Text>
                  <Text className="text-2xl font-bold text-white mt-2">{s.value}</Text>
                </View>
                <View className="p-3 bg-slate-800/50 rounded-lg">{s.icon}</View>
              </View>
            </View>
          ))}
        </View>

        <View className="mb-6">
          <View className="flex-row gap-2 flex-wrap">
            {(["pending", "in-progress", "completed", "approved"] as const).map((f) => (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  filter === f ? "bg-blue-600 border-blue-500" : "bg-slate-800 border-slate-700"
                }`}
              >
                <Text className={`text-sm font-medium ${filter === f ? "text-white" : "text-slate-300"}`}>
                  {f.replace("-", " ")} {f === "pending" && `(${pending.length})`}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="space-y-3">
          {activeList.length === 0 ? (
            <View className="bg-slate-800 rounded-xl p-8 border border-slate-700 items-center">
              <Feather name="inbox" size={36} color="#64748b" />
              <Text className="text-slate-400 mt-3 text-center">No {filter.replace("-", " ")} requests</Text>
            </View>
          ) : (
            <View className="space-y-3">
              {activeList.map((r) => (
                <RequestCard
                  key={r.id}
                  request={r}
                  onAccept={acceptRequest}
                  onMarkComplete={completeRequest}
                  onViewDetails={() => setSelected(r.id)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <RequestDetailsDialog
        request={requests.find((r) => r.id === selected) ?? null}
        visible={!!selected}
        onClose={() => setSelected(null)}
        onAccept={acceptRequest}
        onComplete={completeRequest}
        onApprove={approveRequest}
      />
    </SafeAreaView>
  )
}
