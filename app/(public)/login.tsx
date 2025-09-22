import { Colors } from "@/constants/Colors";
import React, { useContext, useState } from "react";
import { Text } from "@react-navigation/elements";

import {
  StyleSheet,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import InputField from "@/components/InputField";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/CustumButton";
import { AuthContext } from "@/context/AuthContext";
import { router } from "expo-router";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { ButtonVariant } from "@/constants/ButtonEnums";
const loginSchema = yup.object().shape({
  userName: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});
const LogInScreen = () => {
  const { login } = useContext(AuthContext);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      userName: "",
      password: "",
    },
    resolver: yupResolver(loginSchema),
  });
  const onSubmit = async (data: { userName: string; password: string }) => {
    try {
      await login(data);
      reset();
      router.replace("/(private)/(tab)/home");
    } catch (error: any) {
      console.error("Login error:", error);
      alert(
        error.message ||
          "Login failed. Please check your credentials and try again."
      );
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.form}>
            <ScreenHeader
              title="Log in into Soluna"
              paragraph="Enter your email and password to log in into the app"
            />

            <View style={styles.inputsContainer}>
              <Controller
                control={control}
                name="userName"
                render={({ field: { onChange, value } }) => (
                  <>
                    <InputField
                      placeholder="Username"
                      placeholderTextColor={Colors.text}
                      value={value}
                      onChangeText={onChange}
                    />
                    {errors.userName && (
                      <Text style={styles.error}>
                        {errors.userName.message}
                      </Text>
                    )}
                  </>
                )}
              />
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                  <>
                    <InputField
                      placeholder="Password"
                      placeholderTextColor={Colors.text}
                      secureTextEntry={true}
                      value={value}
                      onChangeText={onChange}
                    />
                    {errors.password && (
                      <Text style={styles.error}>
                        {errors.password.message}
                      </Text>
                    )}
                  </>
                )}
              />
            </View>
          </View>
        </ScrollView>
        <View style={styles.loginBtn}>
          <Button
            title="Log in"
            variant={ButtonVariant.Contained}
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
          />
        </View>
      </KeyboardAvoidingView>
    </>
  );
};
export default LogInScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  form: {
    flex: 1,
  },

  inputsContainer: {
    marginTop: 24,
    gap: 16,
  },
  error: {
    color: Colors.error,
    fontSize: 10,
    marginLeft: 15,
  },
  loginBtn: {
    paddingVertical: 40,
  },
});
