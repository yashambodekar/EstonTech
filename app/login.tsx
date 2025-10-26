"use client"

import { useState } from "react"
import { View, Text, TextInput, Alert, Pressable } from "react-native"
import { useRouter } from "expo-router"
import { useApp } from "../src/context/AppProvider"
import { Feather } from "@expo/vector-icons"

export default function LoginScreen() {
  const [id, setId] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const { login } = useApp()

  const handleLogin = () => {
    const ok = login(id.trim(), password)
    if (ok) {
      router.replace("/tabs/dashboard")
    } else {
      Alert.alert("Login failed", "Please check your ID and password")
    }
  }

  return (
    <View className="flex-1 justify-center px-6 bg-gradient-to-b from-slate-900 to-slate-800">
      <View className="mb-12">
        <View className="w-12 h-12 bg-blue-500 rounded-xl items-center justify-center mb-4">
          <Feather name="package" size={24} color="white" />
        </View>
        <Text className="text-4xl font-bold text-white mb-2">Eston</Text>
        <Text className="text-sm text-slate-400">Production Management</Text>
      </View>

      <View className="space-y-4 mb-6">
        <View>
          <Text className="text-sm font-semibold text-slate-300 mb-2">Worker ID</Text>
          <TextInput
            value={id}
            onChangeText={setId}
            className="border border-slate-600 rounded-lg px-4 py-3 bg-slate-800 text-white placeholder:text-slate-500"
            placeholder="e.g. W1001"
            placeholderTextColor="#64748b"
          />
        </View>

        <View>
          <Text className="text-sm font-semibold text-slate-300 mb-2">Password</Text>
          <View className="flex-row items-center border border-slate-600 rounded-lg bg-slate-800 px-4">
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              className="flex-1 py-3 text-white placeholder:text-slate-500"
              placeholder="Enter your password"
              placeholderTextColor="#64748b"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)} className="p-2">
              <Feather name={showPassword ? "eye" : "eye-off"} size={18} color="#94a3b8" />
            </Pressable>
          </View>
        </View>
      </View>

      <Pressable onPress={handleLogin} className="bg-blue-600 rounded-lg py-3 items-center active:bg-blue-700 mb-4">
        <Text className="text-white font-semibold text-base">Sign In</Text>
      </Pressable>

      <Text className="text-center text-slate-400 text-xs">Secure login for authorized personnel only</Text>
    </View>
  )
}
