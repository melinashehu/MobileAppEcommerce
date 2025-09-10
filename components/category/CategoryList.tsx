import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import CategoryChip from "./CategoryChip";
import { Category } from "@/api/categoryApi";

interface Props {
  categories: Category[];
  selectedCategoryId: number | null;
  onCategoryPress: (id: number | null) => void;
  onEditPress: () => void;
  onAddPress: () => void;
}

export default function CategoryList({
  categories,
  selectedCategoryId,
  onCategoryPress,
  onEditPress,
  onAddPress,
}: Props) {
  const chips = [{ id: 0, code: "All" }, ...categories];

  return (
    <View style={{ gap: 16 }}>
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryText}>Categories</Text>
        <View style={styles.categoryBtn}>
          <TouchableOpacity
            style={styles.cBtn}
            onPress={onEditPress}
            disabled={selectedCategoryId === null}
          >
            <View style={styles.editDeleteCategoryIcon}>
              <Ionicons name="pencil" size={14} color="white" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cBtn} onPress={onAddPress}>
            <View style={styles.editDeleteCategoryIcon}>
              <Ionicons name="add" size={18} color="white" />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={chips}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => {
          const isAll = item.id === 0;
          const isSelected =
            (isAll && selectedCategoryId === null) ||
            item.id === selectedCategoryId;

          return (
            <CategoryChip
              code={item.code}
              selected={isSelected}
              onPress={() => onCategoryPress(isAll ? null : item.id)}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 22,
    color: Colors.text,
  },
  categoryBtn: { gap: 8, flexDirection: "row", alignItems: "center" },
  editDeleteCategoryIcon: { padding: 10 },
  cBtn: {
    backgroundColor: Colors.button2,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
