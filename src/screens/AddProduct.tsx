import React, { useState } from "react";
import { View, Text, TextInput, ImageBackground, Pressable, Animated, Alert } from "react-native";
import { supabase } from "../supabaseClient";

type Product = {
  id: string;
  name: string;
  qty: number;
};

type Props = {
  onAdded?: () => void; // optional callback to refresh list
};

export default function AddProduct({ onAdded }: Props) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");

  const onAdd = async () => {
    if (!name.trim() || !qty.trim()) {
      Alert.alert("Error", "Please enter both product name and quantity.");
      return;
    }

    const newProduct: Omit<Product, "id"> = {
      name,
      qty: Number(qty),
    };

    // Insert into Supabase
    const { data, error } = await supabase
      .from("products")
      .insert([newProduct])
      .select();

    if (error) {
      Alert.alert("Error", error.message);
      return;
    }

    Alert.alert("Success", "Product added successfully!");
    setName("");
    setQty("");

    if (onAdded) onAdded();
  };

  const scale = new Animated.Value(1);
  const onPressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <ImageBackground
      source={require("../../assets/pink.png")}
      style={{ flex: 1, width: "100%", height: "100%" }}
      resizeMode="cover"
    >
      <View style={{ flex: 1, paddingTop: 120, alignItems: "center" }}>
        <View
          style={{
            width: "90%",
            backgroundColor: "rgba(255,255,255,0.7)",
            borderRadius: 20,
            padding: 20,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 5,
          }}
        >
          <Text style={{ marginBottom: 6, fontSize: 18, fontWeight: "600" }}>Product Name</Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ffb6c1",
              borderRadius: 12,
              padding: 12,
              marginBottom: 16,
              backgroundColor: "white",
              shadowColor: "#ffb6c1",
              shadowOpacity: 0.3,
              shadowRadius: 5,
            }}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Cat Food"
            placeholderTextColor="#ff69b4"
          />

          <Text style={{ marginBottom: 6, fontSize: 18, fontWeight: "600" }}>Quantity</Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ffb6c1",
              borderRadius: 12,
              padding: 12,
              marginBottom: 16,
              backgroundColor: "white",
              shadowColor: "#ffb6c1",
              shadowOpacity: 0.3,
              shadowRadius: 5,
            }}
            value={qty}
            onChangeText={(text) => setQty(text.replace(/[^0-9]/g, ""))}
            placeholder="e.g. 20"
            placeholderTextColor="#ff69b4"
            keyboardType="numeric"
          />

          <Animated.View style={{ transform: [{ scale }] }}>
            <Pressable
              onPress={onAdd}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              style={{
                backgroundColor: "#ff69b4",
                paddingVertical: 14,
                borderRadius: 15,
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
                  textAlign: "center",
                  fontWeight: "700",
                  fontSize: 16,
                  letterSpacing: 1,
                }}
              >
                ADD PRODUCT
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </View>
    </ImageBackground>
  );
}