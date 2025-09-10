import BirthdayInput from "@/components/BirthdayInput";
import Button from "@/components/CustumButton";
import InputField from "@/components/InputField";
import ScreenHeader from "@/components/ScreenHeader";
import { Colors } from "@/constants/Colors";
import { useContext } from "react";
import {
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
} from "react-native";
import { AuthContext } from "@/context/AuthContext";
import { router } from "expo-router";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { ButtonVariant } from "@/constants/ButtonEnums";
const registerSchema = yup.object().shape({
  fullname: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  birthday: yup.string().required("Birthday is required"),
  phone: yup.string().required("Phone is required"),
  username: yup.string().required("Username is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const RegisterScreen = () => {
  const { registerUser } = useContext(AuthContext);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullname: "",
      email: "",
      birthday: "",
      phone: "",
      username: "",
      password: "",
    },
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      await registerUser({
        firstName: data.fullname.split(" ")[0] || data.fullname,
        lastName: data.fullname.split(" ")[1] || "",
        email: data.email,
        birthdate: data.birthday + "T00:00:00.000Z",
        phone: data.phone,
        username: data.username,
        password: data.password,
      });
      reset();
      router.push("/login");
    } catch (error: any) {
      alert("Registration failed: " + error.message);
    }
  };

  return (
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
            title="Set up your account"
            paragraph="Please complete all information to create your account on Soluna"
          />
          <View style={styles.inputsContainer}>
            <Controller
              control={control}
              name="fullname"
              render={({ field: { onChange, value } }) => (
                <>
                  <InputField
                    placeholder="Full Name"
                    placeholderTextColor={Colors.text}
                    value={value}
                    onChangeText={onChange}
                  />
                  {errors.fullname && (
                    <Text style={styles.errorText}>
                      {errors.fullname.message}
                    </Text>
                  )}
                </>
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <>
                  <InputField
                    placeholder="Email"
                    placeholderTextColor={Colors.text}
                    keyboardType="email-address"
                    value={value}
                    onChangeText={onChange}
                  />
                  {errors.email && (
                    <Text style={styles.errorText}>{errors.email.message}</Text>
                  )}
                </>
              )}
            />
            <Controller
              control={control}
              name="birthday"
              render={({ field: { onChange } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Birthday</Text>
                    <BirthdayInput onDateChange={onChange} />
                  </View>
                  {errors.birthday && (
                    <Text style={styles.errorText}>
                      {errors.birthday.message}
                    </Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Phone Number</Text>
                    <InputField
                      placeholder="Phone"
                      placeholderTextColor={Colors.text}
                      keyboardType="phone-pad"
                      maxLength={15}
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.phone && (
                    <Text style={styles.errorText}>{errors.phone.message}</Text>
                  )}
                </>
              )}
            />
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, value } }) => (
                <>
                  <InputField
                    placeholder="Username"
                    placeholderTextColor={Colors.text}
                    value={value}
                    onChangeText={onChange}
                  />
                  {errors.username && (
                    <Text style={styles.errorText}>
                      {errors.username.message}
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
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                  />
                  {errors.password && (
                    <Text style={styles.errorText}>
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
          title="Create Account"
          variant={ButtonVariant.Contained}
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  inputsContainer: {
    gap: 16,
    marginTop: 24,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  form: {
    flex: 1,
  },
  errorText: {
    color: Colors.error,
    fontSize: 10,
    marginLeft: 15,
  },
  loginBtn: {
    paddingVertical: 40,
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
});
