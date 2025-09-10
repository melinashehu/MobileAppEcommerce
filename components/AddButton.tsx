import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface Props {
  onPress: () => void;
}
const AddButton = ({ onPress }: Props) => {
  return (
    <View style={styles.footer}>
      <TouchableOpacity style={styles.addProduct} onPress={onPress}>
        <View style={styles.addIcon}>
          <Ionicons name="add" size={22} color={Colors.background} />
        </View>
      </TouchableOpacity>
    </View>
  );
};
export default AddButton;
const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 33,
    right: 1,
  },
  addProduct: {
    backgroundColor: Colors.iconColor,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  addIcon: {
    padding: 16,
  },
});
