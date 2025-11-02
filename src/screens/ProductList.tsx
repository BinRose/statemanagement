import React, { useEffect, useState } from "react";
import { ScrollView, Text } from "react-native";
import { supabase } from "../supabaseClient";
import ProductItem from "../components/ProductItem";

type Product = {
  id: string;
  name: string;
  qty: number;
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from("products") // table name as string
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.log("Error fetching products:", error.message);
      return;
    }

    setProducts(data as Product[] || []);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      {products.length === 0 ? (
        <Text style={{ textAlign: "center", color: "#ff69b4", fontWeight: "600" }}>
          No products yet
        </Text>
      ) : (
        products.map((item) => (
          <ProductItem key={item.id} item={item} onDeleted={fetchProducts} />
        ))
      )}
    </ScrollView>
  );
}