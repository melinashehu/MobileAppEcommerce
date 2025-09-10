import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Touchable, TouchableOpacity } from "react-native";
import { View, Text } from "react-native";
import { Colors } from "@/constants/Colors";
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationProps) => {
  return (
    <View style={styles.paginationControl}>
      <TouchableOpacity
        onPress={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || disabled}
        style={styles.paginationControlBtn}
      >
        <Ionicons name="chevron-back" size={24} color={Colors.text} />
      </TouchableOpacity>
      <View>
        <Text style={styles.infotxt}>
          Page {currentPage} of {totalPages}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages || disabled}
        style={styles.paginationControlBtn}
      >
        <Ionicons name="chevron-forward" size={24} color={Colors.text} />
      </TouchableOpacity>
    </View>
  );
};
export default Pagination;
const styles = StyleSheet.create({
  paginationControl: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
  },
  paginationControlBtn: {
    borderColor: Colors.border,
  },

  infotxt: {
    color: Colors.text,
  },
});
