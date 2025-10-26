import { Modal, View, Text, Pressable, ScrollView } from "react-native"
import type { ProductionRequest } from "../../src/types"
import { Feather, MaterialIcons } from "@expo/vector-icons"

interface Props {
  request: ProductionRequest | null
  visible: boolean
  onClose: () => void
  onAccept?: (id: string) => void
  onComplete?: (id: string) => void
  onApprove?: (id: string) => void
}

export function RequestDetailsDialog({ request, visible, onClose, onAccept, onComplete, onApprove }: Props) {
  if (!request) return null

  const isOverdue = new Date(request.deadline) < new Date() && request.status !== "approved"

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-slate-800 rounded-t-3xl p-6 max-h-[85%] border-t border-slate-700">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-white">{request.productName}</Text>
            <Pressable onPress={onClose} className="p-2 active:bg-slate-700 rounded-lg">
              <Feather name="x" size={20} color="#94a3b8" />
            </Pressable>
          </View>

          <Text className="text-sm text-slate-400">
            {request.requestedBy} • {new Date(request.requestedAt).toLocaleString()}
          </Text>

          <ScrollView className="mt-4" showsVerticalScrollIndicator={false}>
            <View className="space-y-4">
              <View className="flex-row items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                <View className="flex-row items-center space-x-2">
                  <View className="p-2 bg-slate-600 rounded-lg">
                    <MaterialIcons name="inventory" size={16} color="#94a3b8" />
                  </View>
                  <Text className="text-sm text-slate-300">Scheduled: {request.scheduledTime}h</Text>
                </View>
                <Text className={`text-sm font-semibold ${isOverdue ? "text-red-400" : "text-slate-300"}`}>
                  {isOverdue ? "Overdue" : new Date(request.deadline).toLocaleString()}
                </Text>
              </View>

              <View>
                <Text className="text-sm font-bold text-white mb-3">Raw Materials</Text>
                <View className="space-y-2">
                  {request.rawMaterials.map((m) => (
                    <View
                      key={m.id}
                      className="flex-row items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600"
                    >
                      <View className="flex-row items-center space-x-2">
                        <MaterialIcons name="category" size={16} color="#3b82f6" />
                        <Text className="text-sm text-white">{m.name}</Text>
                      </View>
                      <Text className="text-sm text-slate-400">
                        {m.quantity} {m.unit}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {(request.acceptedAt || request.completedAt || request.approvedAt) && (
                <View>
                  <Text className="text-sm font-bold text-white mb-3">Timeline</Text>
                  <View className="space-y-3">
                    {request.acceptedAt && (
                      <View className="flex-row items-start space-x-3 p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                        <Feather name="check-circle" size={16} color="#3b82f6" />
                        <View>
                          <Text className="text-xs text-slate-400">Accepted</Text>
                          <Text className="text-sm text-white mt-1">
                            {new Date(request.acceptedAt).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    )}
                    {request.completedAt && (
                      <View className="flex-row items-start space-x-3 p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                        <Feather name="check-circle" size={16} color="#a855f7" />
                        <View>
                          <Text className="text-xs text-slate-400">Completed</Text>
                          <Text className="text-sm text-white mt-1">
                            {new Date(request.completedAt).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    )}
                    {request.approvedAt && (
                      <View className="flex-row items-start space-x-3 p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                        <Feather name="check-circle" size={16} color="#10b981" />
                        <View>
                          <Text className="text-xs text-slate-400">Approved</Text>
                          <Text className="text-sm text-white mt-1">
                            {new Date(request.approvedAt).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>
                </View>
              )}
            </View>
          </ScrollView>

          <View className="flex-row items-center gap-2 mt-6">
            {request.status === "pending" && onAccept && (
              <Pressable
                onPress={() => {
                  onAccept(request.id)
                  onClose()
                }}
                className="flex-1 bg-blue-600 py-3 rounded-lg active:bg-blue-700"
              >
                <Text className="text-white font-semibold text-center">Accept</Text>
              </Pressable>
            )}

            {(request.status === "accepted" || request.status === "in-progress") && onComplete && (
              <Pressable
                onPress={() => {
                  onComplete(request.id)
                  onClose()
                }}
                className="flex-1 bg-emerald-600 py-3 rounded-lg active:bg-emerald-700"
              >
                <Text className="text-white font-semibold text-center">Complete</Text>
              </Pressable>
            )}

            {request.status === "completed" && onApprove && (
              <Pressable
                onPress={() => {
                  onApprove(request.id)
                  onClose()
                }}
                className="flex-1 bg-violet-600 py-3 rounded-lg active:bg-violet-700"
              >
                <Text className="text-white font-semibold text-center">Approve</Text>
              </Pressable>
            )}

            <Pressable onPress={onClose} className="flex-1 bg-slate-700 py-3 rounded-lg active:bg-slate-600">
              <Text className="text-slate-200 font-semibold text-center">Close</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  )
}
