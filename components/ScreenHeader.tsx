import { Colors } from "@/constants/Colors";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";
type PropHeader = {
  title: string;
  paragraph: string;
};
const ScreenHeader = ({ title, paragraph }: PropHeader) => {
  return (
    <View style={styles.container}>
      <View>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Image
            source={require("@/assets/images/back.png")}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.textHeader}>
        <Text style={styles.loginHeader}>{title}</Text>
        <Text style={styles.loginParagraph}>{paragraph}</Text>
      </View>
    </View>
  );
};
export default ScreenHeader;
const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    gap: 16,
  },
  textHeader: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    gap: 8,
  },
  loginHeader: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 24,
    color: Colors.text,
  },
  loginParagraph: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.paragraph,
  },
  backBtn: {
    backgroundColor: Colors.button2,
    borderRadius: 15,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    width: 30,
  },
});
