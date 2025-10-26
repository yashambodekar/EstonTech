"use client"

import { useMemo } from "react"
import { SafeAreaView, ScrollView, View, Text } from "react-native"
import { useApp } from "../../src/context/AppProvider"
import { Feather, MaterialCommunityIcons, FontAwesome5, Ionicons } from "@expo/vector-icons"

function ProgressBar({ value }: { value: number }) {
  const pct = Math.min(Math.max(value, 0), 100)
  return (
    <View className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
      <View className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${pct}%` }} />
    </View>
  )
}

export default function ProfileScreen() {
  const { worker, achievements } = useApp()

  const nextLevelPoints = worker ? worker.level * 300 : 0
  const currentProgressPct = useMemo(() => (worker ? ((worker.totalPoints % 300) / 300) * 100 : 0), [worker])

  const stats = worker
    ? [
        {
          label: "Completed",
          value: worker.tasksCompleted,
          icon: <Feather name="check-circle" size={18} color="#10b981" />,
        },
        {
          label: "In Progress",
          value: worker.tasksInProgress,
          icon: <Feather name="loader" size={18} color="#3b82f6" />,
        },
        {
          label: "Pending",
          value: worker.tasksPending,
          icon: <MaterialCommunityIcons name="target" size={18} color="#f59e0b" />,
        },
        {
          label: "On-Time Rate",
          value: `${worker.onTimeCompletion}%`,
          icon: <Feather name="trending-up" size={18} color="#06b6d4" />,
        },
      ]
    : []

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <ScrollView contentContainerStyle={{ paddingBottom: 48 }} className="px-4 pt-6 space-y-6">
        <View>
          <Text className="text-3xl font-bold text-white">Profile</Text>
          <Text className="text-sm text-slate-400 mt-1">Your performance overview</Text>
        </View>

        {worker && (
          <>
            <View className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 shadow-lg">
              <View className="flex-row items-center">
                <View className="w-16 h-16 rounded-full bg-white/10 items-center justify-center mr-4 border border-white/20">
                  <Text className="text-white text-xl font-bold">
                    {worker.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </Text>
                </View>

                <View className="flex-1">
                  <Text className="text-white text-lg font-bold">{worker.name}</Text>
                  <Text className="text-blue-100 text-sm">ID: {worker.id}</Text>

                  <View className="flex-row mt-3 gap-5">
                    <View>
                      <Text className="text-blue-100 text-xs">Level</Text>
                      <Text className="text-white text-lg font-bold">{worker.level}</Text>
                    </View>
                    <View>
                      <Text className="text-blue-100 text-xs">Points</Text>
                      <Text className="text-white text-lg font-bold">{worker.totalPoints}</Text>
                    </View>
                    <View>
                      <Text className="text-blue-100 text-xs">Avg Time</Text>
                      <Text className="text-white text-lg font-bold">{worker.averageCompletionTime}h</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            <View className="bg-slate-800 rounded-xl p-4 border border-slate-700 mb-3">
              <View className="flex-row items-center justify-between mb-3">
                <View>
                  <Text className="text-sm font-semibold text-white">Level Progress</Text>
                  <Text className="text-xs text-slate-400 mt-1">
                    {nextLevelPoints - (worker.totalPoints % 300)} points to Level {worker.level + 1}
                  </Text>
                </View>
                <Text className="text-xs text-slate-400">{Math.round(currentProgressPct)}%</Text>
              </View>
              <ProgressBar value={currentProgressPct} />
            </View>

            <View className="flex-row flex-wrap gap-3 mb-3">
              {stats.map((s) => (
                <View key={s.label} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex-1 min-w-[48%]">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-xs text-slate-400">{s.label}</Text>
                      <Text className="text-2xl font-bold text-white mt-2">{s.value}</Text>
                    </View>
                    <View className="p-3 bg-slate-700 rounded-lg">{s.icon}</View>
                  </View>
                </View>
              ))}
            </View>

            <View className="bg-slate-800 rounded-xl p-4 border border-slate-700 mb-4">
              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-lg font-bold text-white">Achievements</Text>
                  <Text className="text-xs text-slate-400 mt-1">
                    {achievements.filter((a) => a.earned).length} of {achievements.length} unlocked
                  </Text>
                </View>
                <FontAwesome5 name="award" size={20} color="#f59e0b" />
              </View>

              <View className="space-y-3 mb-3">
                {achievements.map((ach) => (
                  <View
                    key={ach.id}
                    className={`flex-row items-start justify-between p-3 mb-3 rounded-lg border ${
                      ach.earned ? "bg-amber-500/10 border-amber-500/30" : "bg-slate-700/50 border-slate-600"
                    }`}
                  >
                    <View className="flex-row items-center gap-3 flex-1">
                      <View className={`p-3 rounded-full ${ach.earned ? "bg-amber-500" : "bg-slate-700"}`}>
                        <Ionicons
                          name={ach.earned ? "trophy" : "star-outline"}
                          size={18}
                          color={ach.earned ? "#fff" : "#94a3b8"}
                        />
                      </View>
                      <View className="flex-1">
                        <Text className={`font-semibold ${ach.earned ? "text-white" : "text-slate-400"}`}>
                          {ach.title}
                        </Text>
                        <Text className="text-xs text-slate-400 mt-1">{ach.description}</Text>
                        {ach.earned && ach.earnedAt && (
                          <Text className="text-xs text-slate-500 mt-1">
                            Earned {new Date(ach.earnedAt).toLocaleDateString()}
                          </Text>
                        )}
                      </View>
                    </View>
                    {ach.earned && <Feather name="check-circle" size={18} color="#10b981" />}
                  </View>
                ))}
              </View>
            </View>

            <View className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <Text className="text-lg font-bold text-white mb-4">Performance</Text>

              <View className="space-y-4">
                <View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-slate-300">On-Time Rate</Text>
                    <Text className="text-sm font-semibold text-white">{worker.onTimeCompletion}%</Text>
                  </View>
                  <ProgressBar value={worker.onTimeCompletion} />
                </View>

                <View className="flex-row gap-3 mt-3">
                  <View className="flex-1 bg-slate-700/50 rounded-lg p-3">
                    <Text className="text-xs text-slate-400">Total Tasks</Text>
                    <Text className="text-2xl font-bold text-white mt-1">
                      {worker.tasksCompleted + worker.tasksInProgress + worker.tasksPending}
                    </Text>
                  </View>
                  <View className="flex-1 bg-slate-700/50 rounded-lg p-3">
                    <Text className="text-xs text-slate-400">Avg Time</Text>
                    <Text className="text-2xl font-bold text-white mt-1">{worker.averageCompletionTime}h</Text>
                  </View>
                  <View className="flex-1 bg-slate-700/50 rounded-lg p-3">
                    <Text className="text-xs text-slate-400">Success</Text>
                    <Text className="text-2xl font-bold text-white mt-1">98%</Text>
                  </View>
                </View>
              </View>
            </View>
          </>
        )}

        {!worker && (
          <SafeAreaView className="flex-1 items-center justify-center bg-slate-900">
            <Text className="text-base text-slate-400">No worker logged in.</Text>
          </SafeAreaView>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}
