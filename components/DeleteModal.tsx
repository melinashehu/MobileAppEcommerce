import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Colors } from "@/constants/Colors";
import Button from "./CustumButton";
import { ButtonSize, ButtonVariant } from "@/constants/ButtonEnums";

interface DeleteModalProps {
  open: boolean;
  name: string;
  type: "product" | "bank" | "transaction";
  onDelete: () => void;
  onCancel: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  open,
  name,
  type,
  onDelete,
  onCancel,
}) => {
  if (!open) return null;

  const message =
    type === "bank"
      ? `Are you sure you want to delete the bank account "${name}"? If you delete your bank it will be permanently gone.`
      : type === "transaction"
      ? `Are you sure you want to delete the transaction "${name}"? If you delete your transaction it will be permanently gone.`
      : `Are you sure you want to delete "${name}"? If you delete your product it will be permanently gone.`;

  return (
    <Modal transparent visible={open} animationType="slide">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <View style={styles.bar}></View>
              <View style={styles.header}>
                <Text style={styles.title}>Delete "{name}"</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={onCancel}>
                  <Ionicons name="close" size={14} color={Colors.text} />
                </TouchableOpacity>
              </View>
              <View style={styles.body}>
                <Text style={styles.deleteParagraph}>{message}</Text>
                <View style={styles.action}>
                  <Button
                    title="Cancel"
                    variant={ButtonVariant.Outlined}
                    size={ButtonSize.Large}
                    onPress={onCancel}
                  />

                  <Button
                    title="Delete"
                    variant={ButtonVariant.Delete}
                    onPress={onDelete}
                    size={ButtonSize.Large}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
export default DeleteModal;
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    paddingHorizontal: 16,
  },
  bar: {
    marginHorizontal: 143,
    paddingVertical: 2,
    borderRadius: 20,
    backgroundColor: Colors.border,
    marginTop: 6,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 34,
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  closeBtn: {
    padding: 8,

    borderRadius: 14.5,
    gap: 10,
    backgroundColor: Colors.button2,
    justifyContent: "center",
    alignItems: "center",
  },
  body: {
    gap: 22,
  },
  deleteParagraph: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.paragraph,
    height: 70,
  },
  action: {
    display: "flex",
    flexDirection: "row",
    gap: 8,
    marginBottom: 27,
  },
});
