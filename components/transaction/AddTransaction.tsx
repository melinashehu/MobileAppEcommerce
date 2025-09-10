import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
  Switch,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Controller, useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Dropdown } from "react-native-element-dropdown";
import AntDesign from "@expo/vector-icons/AntDesign";

import ScreenHeader from "@/components/ScreenHeader";
import InputField from "@/components/InputField";
import Button from "@/components/CustumButton";
import { Colors } from "@/constants/Colors";
import { addTransaction, BankTransaction } from "@/api/transactionApi";
import { BankAccount, getAllBankAccounts, updateBank } from "@/api/bankApi";
import { ButtonVariant } from "@/constants/ButtonEnums";

enum TransactionAction {
  Debit = 1,
  Credit = 2,
}

interface AddTransactionFormValues {
  bankAccountId: number;
  action: TransactionAction;
  amount: number;
  description: string;
  isActive: boolean;
}

interface AddBankTransactionModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const schema = yup.object({
  bankAccountId: yup.number().min(1, "Zgjidh një bankë").required(),
  action: yup
    .number()
    .oneOf([TransactionAction.Debit, TransactionAction.Credit])
    .required("Zgjidh veprimin"),
  amount: yup
    .number()
    .typeError("Shuma duhet të jetë numër")
    .moreThan(0, "Shuma duhet të jetë > 0")
    .required(),
  description: yup
    .string()
    .trim()
    .min(2, "Përshkrimi duhet të ketë të paktën 2 karaktere")
    .required("Përshkrimi është i detyrueshëm"),
  isActive: yup.boolean().default(true),
});

const AddBankTransactionModal = ({
  visible,
  onClose,
  onSuccess,
}: AddBankTransactionModalProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddTransactionFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      bankAccountId: 0,
      action: TransactionAction.Debit,
      amount: 0,
      description: "",
      isActive: true,
    },
  });

  const [banks, setBanks] = useState<BankAccount[]>([]);
  const [isFocusBank, setIsFocusBank] = useState(false);
  const [isFocusAction, setIsFocusAction] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchBanks();
    }
  }, [visible]);

  const fetchBanks = async () => {
    try {
      const res = await getAllBankAccounts();
      setBanks(res.data.resultData?.data ?? res.data.resultData ?? []);
    } catch (err) {
      console.error("Error fetching banks:", err);
      Alert.alert("Error", "Nuk u ngarkuan bankat");
    }
  };

  const actionsData = useMemo(
    () => [
      { label: "Debit (-)", value: TransactionAction.Debit },
      { label: "Credit (+)", value: TransactionAction.Credit },
    ],
    []
  );

  const onSubmit: SubmitHandler<AddTransactionFormValues> = async (data) => {
    try {
      const payload: BankTransaction = {
        bankAccountId: data.bankAccountId,
        action: data.action,
        amount: data.amount,
        description: data.description,
        isActive: data.isActive,
      };

      const txRes = await addTransaction(payload);

      if (txRes?.data?.isSuccess || txRes?.data?.status) {
        const bank = banks.find((b) => b.id === data.bankAccountId);
        if (!bank) {
          Alert.alert(
            "Warning",
            "Transaksioni u shtua, por banka nuk u gjet për përditësim balance."
          );
        } else {
          const delta =
            data.action === TransactionAction.Debit
              ? -data.amount
              : data.amount;
          const newBalance = bank.balance + delta;

          if (typeof bank.id === "number") {
            const updatedBank: BankAccount = {
              ...bank,
              balance: newBalance,
            };
            await updateBank(bank.id, updatedBank);
          }

          await fetchBanks();
        }

        Alert.alert("Sukses", "Transaksioni u shtua me sukses!");
        if (onSuccess) onSuccess();
        reset();
        onClose();
      } else {
        Alert.alert(
          "Error",
          txRes?.data?.message || "Dështoi shtimi i transaksionit"
        );
      }
    } catch (error) {
      console.error("Failed to add transaction", error);
      Alert.alert("Error", "Diçka shkoi keq. Provo përsëri.");
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <Pressable style={styles.closeButton} onPress={onClose}>
          <AntDesign name="close" size={24} color={Colors.text} />
        </Pressable>

        <ScreenHeader
          title="Add Transaction"
          paragraph="Plotëso të dhënat për të regjistruar një transaksion bankar"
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
                name="bankAccountId"
                render={({ field: { onChange, value } }) => (
                  <>
                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocusBank && { borderColor: Colors.button },
                      ]}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={banks.map((b) => ({
                        label: `${b.name} (${b.code ?? b.id}) - ${b.balance}`,
                        value: b.id,
                      }))}
                      search
                      maxHeight={300}
                      labelField="label"
                      valueField="value"
                      placeholder={!isFocusBank ? "Zgjidh Bankën" : "..."}
                      searchPlaceholder="Kërko..."
                      value={value}
                      onFocus={() => setIsFocusBank(true)}
                      onBlur={() => setIsFocusBank(false)}
                      onChange={(item) => {
                        onChange(item.value);
                        setIsFocusBank(false);
                      }}
                      renderLeftIcon={() => (
                        <AntDesign
                          style={styles.icon}
                          color={isFocusBank ? Colors.button : Colors.text}
                          name="bank"
                          size={20}
                        />
                      )}
                    />
                    {errors.bankAccountId && (
                      <Text style={styles.error}>
                        {errors.bankAccountId.message}
                      </Text>
                    )}
                  </>
                )}
              />

              <Controller
                control={control}
                name="action"
                render={({ field: { onChange, value } }) => (
                  <>
                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocusAction && { borderColor: Colors.button },
                      ]}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      data={actionsData}
                      maxHeight={180}
                      labelField="label"
                      valueField="value"
                      placeholder={!isFocusAction ? "Zgjidh Veprimin" : "..."}
                      value={value}
                      onFocus={() => setIsFocusAction(true)}
                      onBlur={() => setIsFocusAction(false)}
                      onChange={(item) => {
                        onChange(item.value);
                        setIsFocusAction(false);
                      }}
                      renderLeftIcon={() => (
                        <AntDesign
                          style={styles.icon}
                          color={isFocusAction ? Colors.button : Colors.text}
                          name="sync"
                          size={20}
                        />
                      )}
                    />
                    {errors.action && (
                      <Text style={styles.error}>
                        {errors.action.message as string}
                      </Text>
                    )}
                  </>
                )}
              />

              <Controller
                control={control}
                name="amount"
                render={({ field: { onChange, value } }) => (
                  <>
                    <InputField
                      placeholder="Amount"
                      placeholderTextColor={Colors.text}
                      value={value?.toString() ?? ""}
                      onChangeText={(text) => onChange(Number(text))}
                      keyboardType="numeric"
                    />
                    {errors.amount && (
                      <Text style={styles.error}>{errors.amount.message}</Text>
                    )}
                  </>
                )}
              />

              <Controller
                control={control}
                name="description"
                render={({ field: { onChange, value } }) => (
                  <>
                    <InputField
                      placeholder="Description"
                      placeholderTextColor={Colors.text}
                      value={value}
                      onChangeText={onChange}
                    />
                    {errors.description && (
                      <Text style={styles.error}>
                        {errors.description.message}
                      </Text>
                    )}
                  </>
                )}
              />

              <Controller
                control={control}
                name="isActive"
                render={({ field: { onChange, value } }) => (
                  <View style={styles.switchRow}>
                    <Text style={{ color: Colors.text, fontSize: 16 }}>
                      Active
                    </Text>
                    <Switch
                      value={value}
                      onValueChange={onChange}
                      trackColor={{
                        false: "Colors.border",
                        true: Colors.button,
                      }}
                      thumbColor={Colors.text}
                    />
                  </View>
                )}
              />
            </View>
          </ScrollView>
          <View style={styles.addTrasaction}>
            <Button
              title="Add Transaction"
              variant={ButtonVariant.Contained}
              onPress={handleSubmit(onSubmit)}
              loading={isSubmitting}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default AddBankTransactionModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
    paddingTop: Platform.OS === "ios" ? 50 : 20,
  },
  closeButton: {
    position: "absolute",
    top: Platform.OS === "ios" ? 50 : 20,
    right: 20,
    zIndex: 1,
  },
  error: { color: Colors.error, fontSize: 14, marginTop: -10 },
  inputsContainer: {
    gap: 16,
    marginTop: 20,
  },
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
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  scrollContainer: {
    flex: 1,
  },
  addTrasaction: {
    paddingVertical: 44,
  },
});
