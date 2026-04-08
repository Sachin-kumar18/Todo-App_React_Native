import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    } else {
      setEditText(todo.text); // revert if blank
    }
    setEditing(false);
  };

  return (
    <View className="bg-white rounded-2xl px-4 py-4 mb-3 shadow-sm flex-row items-center">
      {/* Checkbox */}
      <TouchableOpacity
        onPress={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 flex-shrink-0 ${
          todo.completed ? "bg-indigo-500 border-indigo-500" : "border-gray-300"
        }`}
      >
        {todo.completed && <Ionicons name="checkmark" size={13} color="white" />}
      </TouchableOpacity>

      {/* Text or Edit Input */}
      {editing ? (
        <TextInput
          className="flex-1 text-base text-gray-800 py-0"
          value={editText}
          onChangeText={setEditText}
          onSubmitEditing={handleEditSubmit}
          onBlur={handleEditSubmit}
          autoFocus
          returnKeyType="done"
        />
      ) : (
        <Text
          className={`flex-1 text-base leading-5 ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </Text>
      )}

      {/* Edit button — hidden while editing or when task is completed */}
      {!editing && !todo.completed && (
        <TouchableOpacity
          onPress={() => setEditing(true)}
          className="ml-2 p-1"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="pencil-outline" size={16} color="#6366f1" />
        </TouchableOpacity>
      )}

      {/* Delete button */}
      <TouchableOpacity
        onPress={() => onDelete(todo.id)}
        className="ml-2 p-1"
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="trash-outline" size={17} color="#f87171" />
      </TouchableOpacity>
    </View>
  );
}
