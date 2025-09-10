import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Colors } from "@/constants/Colors";

interface Props {
  title?: string;
  showLine?: boolean;
  showLogo?: boolean;
}

const Header = ({ title, showLine = false, showLogo = false }: Props) => {
  return (
    <View style={styles.container}>
      {showLogo && (
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      )}
      {title && <Text style={styles.title}>{title}</Text>}
      {showLine && <View style={styles.line} />}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  logo: {
    width: 112,
    marginBottom: 23,
    marginTop: 18,
  },
  title: {
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    color: Colors.text,
    paddingVertical: 16,
  },
  line: {
    height: 1,
    backgroundColor: Colors.border,
    paddingHorizontal: 200,
  },
});
