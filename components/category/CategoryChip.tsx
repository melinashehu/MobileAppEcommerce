import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";

interface Props {
  code: string;
  selected?: boolean;
  onPress: () => void;
}

export default function CategoryChip({ code, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.categoryButton, selected && styles.categoryButtonSelected]}
    >
      <Text
        style={[
          styles.categoryButtonText,
          selected && styles.categoryTextSelected,
        ]}
      >
        {code}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  categoryButton: {
    borderRadius: 70,
    backgroundColor: Colors.button2,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 6,
  },
  categoryButtonSelected: { backgroundColor: Colors.button },
  categoryButtonText: {
    fontSize: 16,
    color: Colors.text,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryTextSelected: { color: Colors.background },
});
