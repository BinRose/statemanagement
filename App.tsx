import React, { useState } from "react";
import { SafeAreaView, View, Button } from "react-native";
import { GlobalProvider } from "./src/context/GlobalContext";
import ProductList from "./src/screens/ProductList";
import AddProduct from "./src/screens/AddProduct";
import { ImageBackground } from "react-native";

export default function App() {
  const [screen, setScreen] = useState<"list" | "add">("list");

  return (
    <GlobalProvider>
      <ImageBackground
        source={require("./assets/pink.png")}
        style={{ flex: 1, width: "100%", height: "100%" }}
        resizeMode="cover"
      >
        <SafeAreaView style={{ flex: 1 }}>
          <View
            style={{
              padding: 10,
              flexDirection: "row",
              gap: 10,
              backgroundColor: "transparent"
            }}
          >
            <Button title="Products" onPress={() => setScreen("list")} />
            <Button title="Add Product" onPress={() => setScreen("add")} />
          </View>

          {screen === "list" && <ProductList />}
          {screen === "add" && <AddProduct />}
        </SafeAreaView>
      </ImageBackground>
    </GlobalProvider>
  );
}
