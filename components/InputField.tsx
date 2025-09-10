import { Colors } from "@/constants/Colors";
import { StyleSheet, TextInput } from "react-native";

const InputField = (props: React.ComponentProps<typeof TextInput>) => {
  return <TextInput style={styles.inputField} {...props} />;
};
export default InputField;
const styles = StyleSheet.create({
  inputField: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: 18,
    color: Colors.text,
    padding: 10,
  },
});
