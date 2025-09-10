import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { Product } from "@/api/productApi";

interface Props {
  product: Product;
  onPress: () => void;
  style?: object;
}

export default function ProductCard({ product, onPress, style }: Props) {
  const img =
    product.imagePath ??
    (product as any).imageUrl ??
    (product as any).img ??
    (product as any).imgPath ??
    null;

  return (
    <TouchableOpacity style={[styles.productCard, style]} onPress={onPress}>
      <View style={styles.imageContainer}>
        {img && (
          <Image
            style={{ flex: 1, resizeMode: "cover" }}
            source={{ uri: img }}
          />
        )}
      </View>
      <Text style={styles.productName}>{product.name}</Text>
      <Text style={styles.productPrice}>
        {typeof product.price === "number"
          ? `$${product.price}`
          : product.price}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  productCard: {
    marginBottom: 15,
    flex: 1,
  },
  imageContainer: {
    flex: 1,
    minHeight: 192,
    borderRadius: 8,
    overflow: "hidden",
  },
  productName: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 8,
    color: Colors.text,
  },
  productPrice: {
    fontSize: 12,
    color: Colors.text,
    fontFamily: "Inter_400Regular",
  },
});
