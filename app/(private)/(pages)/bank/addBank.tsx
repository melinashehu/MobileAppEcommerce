import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
  Button as RNButton,
} from "react-native";
import { Controller, useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Dropdown } from "react-native-element-dropdown";

import InputField from "@/components/InputField";
import ScreenHeader from "@/components/ScreenHeader";
import Button from "@/components/CustumButton";
import { Colors } from "@/constants/Colors";
import { Currency, getAllCurrencies } from "@/api/currencyApi";

import { router } from "expo-router";
import { addBank } from "@/api/bankApi";
import { ButtonVariant } from "@/constants/ButtonEnums";

interface AddBankFormValues {
  name: string;
  code: string;
  currencyId: number;
  balance: number;
}

const schema = yup.object({
  name: yup.string().required("Bank name is required"),
  code: yup.string().required("Code is required"),
  currencyId: yup.number().min(1, "Select a currency").required(),
  balance: yup
    .number()
    .typeError("Balance must be a number")
    .min(0, "Balance must be >= 0")
    .required(),
});

const AddBank = ({ onSuccess }: { onSuccess?: () => void }) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddBankFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      code: "",
      currencyId: 0,
      balance: 0,
    },
  });

  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const fetchCurrencies = async () => {
    try {
      const res = await getAllCurrencies();
      setCurrencies(res.data.resultData.data);
    } catch (err) {
      console.error("Error fetching currencies:", err);
      Alert.alert("Error", "Could not load currencies");
    }
  };

  const onSubmit: SubmitHandler<AddBankFormValues> = async (data) => {
    try {
      const payload = {
        ...data,
        clientId: 0,
        isActive: true,
      };
      const res = await addBank(payload);

      if (res?.data?.isSuccess || res?.data?.status) {
        Alert.alert("Success", "Bank account added successfully");
        router.replace("/bank");

        reset();
        if (onSuccess) onSuccess();
      } else {
        router.replace("/bank");
      }
    } catch (error) {
      console.error("Failed to add bank", error);
      Alert.alert("Error", "Something went wrong. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Add Bank"
        paragraph="Please complete all information to add your banking details"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inputsContainer}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Bank Name</Text>
                    <InputField
                      placeholder="Choose your bank"
                      placeholderTextColor={Colors.text}
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.name && (
                    <Text style={styles.error}>{errors.name.message}</Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="code"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Code</Text>
                    <InputField
                      placeholder="J6234234235NC"
                      placeholderTextColor={Colors.text}
                      value={value}
                      onChangeText={onChange}
                    />
                  </View>
                  {errors.code && (
                    <Text style={styles.error}>{errors.code.message}</Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="currencyId"
              render={({ field: { onChange, value } }) => (
                <View style={styles.dropdownRow}>
                  <View style={{ flex: 1 }}>
                    <View>
                      <Text style={styles.text}>Currency</Text>
                      <Dropdown
                        style={[
                          styles.dropdown,
                          isFocus && { borderColor: Colors.button },
                        ]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={currencies.map((c) => ({
                          label: c.code,
                          value: c.id,
                        }))}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus ? "Choose Currency" : "..."}
                        searchPlaceholder="Search..."
                        value={value}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item) => {
                          onChange(item.value);
                          setIsFocus(false);
                        }}
                      />
                      {errors.currencyId && (
                        <Text style={styles.error}>
                          {errors.currencyId.message}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              )}
            />

            <Controller
              control={control}
              name="balance"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Balance</Text>
                    <InputField
                      placeholder="Balance"
                      placeholderTextColor={Colors.text}
                      value={value?.toString() ?? ""}
                      onChangeText={(text) => onChange(Number(text))}
                      keyboardType="numeric"
                    />
                  </View>
                  {errors.balance && (
                    <Text style={styles.error}>{errors.balance.message}</Text>
                  )}
                </>
              )}
            />
          </View>
        </ScrollView>
        <View style={styles.addBank}>
          <Button
            title="Add Bank"
            variant={ButtonVariant.Contained}
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default AddBank;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  inputsContainer: {
    gap: 20,
  },
  scrollContainer: {
    flex: 1,
    marginTop: 32,
  },
  error: {
    color: Colors.error,
    fontSize: 14,
  },
  dropdownRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  dropdown: {
    height: 50,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: Colors.background,
  },
  placeholderStyle: { fontSize: 16, color: Colors.text },
  selectedTextStyle: { fontSize: 16, color: Colors.text },
  iconStyle: { width: 20, height: 20 },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color: Colors.text,
    backgroundColor: Colors.background,
  },
  icon: { marginRight: 5 },
  addCurrencyButton: {
    backgroundColor: Colors.button,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  addCurrencyText: { color: Colors.text, fontFamily: "Inter_600SemiBold" },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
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
  addBank: {
    paddingVertical: 44,
  },
});
