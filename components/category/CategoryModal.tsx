import { Category } from "@/api/categoryApi";
import { Colors } from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import {
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  StyleSheet,
  Keyboard,
  TextInput,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Button from "../CustumButton";
import InputField from "../InputField";
import { ButtonSize, ButtonVariant } from "@/constants/ButtonEnums";

interface CategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Category, "id">) => void;
  onDelete?: (id: number) => void;
  initialData?: Category | null;
}

const CategoryModal: React.FC<CategoryModalProps> = ({
  visible,
  onClose,
  onSubmit,
  onDelete,
  initialData,
}) => {
  const [code, setCode] = useState("");

  useEffect(() => {
    if (initialData) {
      setCode(initialData.code);
    } else {
      setCode("");
    }
  }, [initialData, visible]);

  const handleSubmit = () => {
    if (code.trim()) {
      onSubmit({ code, description: "" });
      onClose();
    }
  };

  return (
    <Modal transparent visible={visible} animationType="slide">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <View style={styles.bar}></View>

              <View style={styles.header}>
                <Text style={styles.title}>
                  {initialData ? "Edit Category" : "Add Category"}
                </Text>
                <TouchableOpacity style={styles.x} onPress={onClose}>
                  <Ionicons name="close" size={14} color={Colors.text} />
                </TouchableOpacity>
              </View>
              <View style={styles.input}>
                <Text style={styles.text}>Category</Text>
                <InputField
                  placeholder="Category Name"
                  placeholderTextColor={Colors.text}
                  value={code}
                  onChangeText={setCode}
                />
              </View>
              {initialData ? (
                <View style={styles.buttonRow}>
                  <Button
                    title="Delete"
                    onPress={() => {
                      if (initialData && onDelete) {
                        onDelete(initialData.id);
                      }
                    }}
                    variant={ButtonVariant.Delete}
                    size={ButtonSize.Large}
                  />
                  <Button
                    title="Save"
                    onPress={handleSubmit}
                    variant={ButtonVariant.Contained}
                    size={ButtonSize.Large}
                  />
                </View>
              ) : (
                <View style={styles.createCategory}>
                  <Button
                    title="Create Category"
                    onPress={handleSubmit}
                    variant={ButtonVariant.Contained}
                    size={ButtonSize.Default}
                  />
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CategoryModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  bar: {
    marginHorizontal: 147,
    paddingVertical: 2,
    borderRadius: 20,
    backgroundColor: Colors.border,
  },
  header: {
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    marginBottom: 27,
    marginTop: 5,
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  x: {
    backgroundColor: Colors.button2,
    padding: 8,
    borderRadius: 14.5,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    marginBottom: 85,
  },
  text: {
    color: Colors.labelText,
    fontFamily: " Inter_400Regular",
    fontSize: 12,
    backgroundColor: Colors.background,
    alignSelf: "flex-start",
    paddingHorizontal: 6,
    marginLeft: 12,
    marginBottom: -10,
    zIndex: 1,
  },
  buttonRow: {
    display: "flex",
    flexDirection: "row",
    paddingVertical: 20,
    gap: 8,
  },
  createCategory: {
    paddingVertical: 44,
  },
});
