import { View, Text, Pressable } from "react-native"
import type { ProductionRequest } from "../../src/types"
import { Feather, MaterialIcons } from "@expo/vector-icons"

interface RequestCardProps {
  request: ProductionRequest
  onAccept?: (id: string) => void
  onViewDetails?: (id: string) => void
  onMarkComplete?: (id: string) => void
}

const statusColor = (status: ProductionRequest["status"]) => {
  switch (status) {
    case "pending":
      return "bg-amber-500/10 border-amber-500/30"
    case "accepted":
    case "in-progress":
      return "bg-blue-500/10 border-blue-500/30"
    case "completed":
      return "bg-violet-500/10 border-violet-500/30"
    case "approved":
      return "bg-emerald-500/10 border-emerald-500/30"
    default:
      return "bg-slate-700/50 border-slate-600"
  }
}

const statusIconColor = (status: ProductionRequest["status"]) => {
  switch (status) {
    case "pending":
      return "#f59e0b"
    case "accepted":
    case "in-progress":
      return "#3b82f6"
    case "completed":
      return "#a855f7"
    case "approved":
      return "#10b981"
    default:
      return "#64748b"
  }
}

export function RequestCard({ request, onAccept, onViewDetails, onMarkComplete }: RequestCardProps) {
  const overdue = new Date(request.deadline) < new Date() && request.status !== "approved"

  return (
    <Pressable
      onPress={() => onViewDetails?.(request.id)}
      className={`bg-slate-800 rounded-xl p-4 border ${
        overdue ? "border-red-500/50" : "border-slate-700"
      } active:bg-slate-700/50`}
    >
      <View className="flex-row items-start">
        <View className={`rounded-lg w-12 h-12 items-center justify-center mr-3 border ${statusColor(request.status)}`}>
          <MaterialIcons name="inventory" size={20} color={statusIconColor(request.status)} />
        </View>

        <View className="flex-1">
          <Text className="text-base font-bold text-white">{request.productName}</Text>
          <Text className="text-xs text-slate-400 mt-1">by {request.requestedBy}</Text>
          <Text className="text-xs text-slate-500 mt-0.5">{new Date(request.requestedAt).toLocaleString()}</Text>

          <View className="flex-row items-center mt-3 justify-between">
            <View className="flex-row items-center space-x-3">
              <View className="flex-row items-center space-x-1 px-2 py-1 bg-slate-700/50 rounded-full">
                <Feather name="clock" size={12} color="#94a3b8" />
                <Text className="text-xs text-slate-300">{request.scheduledTime}h</Text>
              </View>

              <View className="flex-row items-center space-x-1 px-2 py-1 bg-slate-700/50 rounded-full">
                <Feather name="zap" size={12} color="#fbbf24" />
                <Text className="text-xs text-slate-300">{request.points} pts</Text>
              </View>
            </View>

            <View className="flex-row space-x-2">
              {request.status === "pending" && onAccept && (
                <Pressable
                  onPress={() => onAccept(request.id)}
                  className="bg-blue-600 px-3 py-2 rounded-lg active:bg-blue-700"
                >
                  <Text className="text-white text-xs font-semibold">Accept</Text>
                </Pressable>
              )}

              {(request.status === "accepted" || request.status === "in-progress") && onMarkComplete && (
                <Pressable
                  onPress={() => onMarkComplete(request.id)}
                  className="bg-emerald-600 px-3 py-2 rounded-lg active:bg-emerald-700"
                >
                  <Text className="text-white text-xs font-semibold">Done</Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  )
}
