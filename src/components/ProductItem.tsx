import React from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { supabase } from "../supabaseClient";

type Props = {
  item: {
    id: string;
    name: string;
    qty: number;
  };
  onDeleted?: () => void; // callback to refresh the list
};

export default function ProductItem({ item, onDeleted }: Props) {
  const remove = async () => {
    const { error } = await supabase.from("products").delete().eq("id", item.id);
    if (error) {
      Alert.alert("Error", error.message);
      return;
    }
    Alert.alert("Deleted", "Product removed successfully!");
    if (onDeleted) onDeleted(); // refresh parent list
  };

  return (
    <View
      style={{
        backgroundColor: "rgba(255,255,255,0.7)",
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: "#000",
          marginBottom: 8,
        }}
      >
        Product Name: <Text style={{ fontWeight: "500", color: "#000" }}>{item.name}</Text>
      </Text>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: "#000",
          marginBottom: 16,
        }}
      >
        Quantity: <Text style={{ fontWeight: "500", color: "#000" }}>{item.qty}</Text>
      </Text>

      <Pressable
        onPress={remove}
        style={{
          backgroundColor: "#ff69b4",
          paddingVertical: 14,
          borderRadius: 15,
          alignItems: "center",
          shadowColor: "#ff1493",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "700",
            fontSize: 16,
            letterSpacing: 1,
          }}
        >
          DELETE
        </Text>
      </Pressable>
    </View>
  );
}