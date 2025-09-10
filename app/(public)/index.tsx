import Button from "@/components/CustumButton";
import { ButtonVariant } from "@/constants/ButtonEnums";
import { Colors } from "@/constants/Colors";
import { Stack, router } from "expo-router";
import { View, Text, StyleSheet, Image } from "react-native";

export default function WelcomeScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <View style={styles.loginHeader}>
          <Text style={styles.title}>Welcome to</Text>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.logo}
          />
        </View>
        <View style={styles.btnContainer}>
          <Button
            title="Log in"
            variant={ButtonVariant.Contained}
            onPress={() => router.push("/login")}
          />
          <View style={styles.createAccountButton}>
            <Button
              title="Create an Account"
              variant={ButtonVariant.Outlined}
              onPress={() => router.push("/register")}
            />
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
    justifyContent: "space-between",
  },
  loginHeader: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: Colors.text,
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    paddingVertical: 21,
  },
  logo: {
    width: 221.51,
  },
  btnContainer: {
    gap: 16,
  },
  createAccountButton: {
    marginBottom: 37,
  },
});
