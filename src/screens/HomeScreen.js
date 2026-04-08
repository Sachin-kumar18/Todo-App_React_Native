import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import TodoItem from "../components/TodoItem";
import useTodos from "../hooks/useTodos";

const FILTERS = ["All", "Active", "Completed"];

export default function HomeScreen() {
  const { todos, loading, addTodo, deleteTodo, toggleTodo, editTodo, clearCompleted } =
    useTodos();
  const [inputText, setInputText] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const handleAdd = () => {
    addTodo(inputText);
    setInputText("");
  };

  const filteredTodos = todos.filter((t) => {
    if (activeFilter === "Active") return !t.completed;
    if (activeFilter === "Completed") return t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.filter((t) => !t.completed).length;

  if (loading) {
    return (
      <LinearGradient
        colors={["#1e1b4b", "#3730a3", "#4f46e5"]}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" color="#ffffff" />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["#1e1b4b", "#3730a3", "#4f46e5"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={20}
        >
          {/* Header */}
          <View className="px-6 pt-4 pb-6">
            <Text className="text-white text-3xl font-bold tracking-tight">
              My Tasks
            </Text>
            <Text className="text-indigo-300 text-sm mt-1">
              Stay organized, stay productive
            </Text>
          </View>

          {/* Stats bar */}
          <View className="flex-row mx-6 mb-5 bg-white/10 rounded-2xl p-4">
            <View className="flex-1 items-center">
              <Text className="text-white text-2xl font-bold">{todos.length}</Text>
              <Text className="text-indigo-300 text-xs mt-0.5">Total</Text>
            </View>
            <View className="w-px bg-white/20" />
            <View className="flex-1 items-center">
              <Text className="text-amber-300 text-2xl font-bold">{activeCount}</Text>
              <Text className="text-indigo-300 text-xs mt-0.5">Active</Text>
            </View>
            <View className="w-px bg-white/20" />
            <View className="flex-1 items-center">
              <Text className="text-emerald-400 text-2xl font-bold">{completedCount}</Text>
              <Text className="text-indigo-300 text-xs mt-0.5">Done</Text>
            </View>
          </View>

          {/* White card area */}
          <View className="flex-1 bg-slate-100 rounded-t-3xl px-4 pt-5">
            {/* Input */}
            <View className="flex-row items-center bg-white rounded-2xl px-4 py-2 mb-4 shadow-sm">
              <TextInput
                className="flex-1 text-base text-gray-800 py-1"
                placeholder="Add a new task..."
                placeholderTextColor="#9ca3af"
                value={inputText}
                onChangeText={setInputText}
                onSubmitEditing={handleAdd}
                returnKeyType="done"
              />
              <TouchableOpacity
                onPress={handleAdd}
                className="bg-indigo-500 w-9 h-9 rounded-full items-center justify-center ml-2"
              >
                <Ionicons name="add" size={22} color="white" />
              </TouchableOpacity>
            </View>

            {/* Filter tabs */}
            <View className="flex-row bg-white rounded-2xl p-1 mb-4 shadow-sm">
              {FILTERS.map((f) => (
                <TouchableOpacity
                  key={f}
                  onPress={() => setActiveFilter(f)}
                  className={`flex-1 py-2 rounded-xl items-center ${
                    activeFilter === f ? "bg-indigo-500" : ""
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      activeFilter === f ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {f}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Todo list */}
            <FlatList
              data={filteredTodos}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TodoItem
                  todo={item}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 16 }}
              ListEmptyComponent={
                <View className="items-center mt-16">
                  <Ionicons
                    name="checkmark-done-circle-outline"
                    size={64}
                    color="#c7d2fe"
                  />
                  <Text className="text-gray-400 mt-4 text-base text-center">
                    {activeFilter === "Completed"
                      ? "No completed tasks yet"
                      : activeFilter === "Active"
                      ? "No active tasks — great job!"
                      : "No tasks yet.\nAdd one above!"}
                  </Text>
                </View>
              }
            />

            {/* Clear completed */}
            {completedCount > 0 && (
              <TouchableOpacity
                onPress={clearCompleted}
                className="mb-2 py-3 bg-red-50 rounded-2xl items-center border border-red-100"
              >
                <Text className="text-red-400 font-semibold text-sm">
                  Clear {completedCount} completed{" "}
                  {completedCount === 1 ? "task" : "tasks"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
