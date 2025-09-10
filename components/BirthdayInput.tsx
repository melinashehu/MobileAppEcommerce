import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  TextInput,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Colors } from "@/constants/Colors";

interface BirthdayInputProps {
  onDateChange: (date: string) => void;
}

const BirthdayInput: React.FC<BirthdayInputProps> = ({ onDateChange }) => {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [chosenDate, setChosenDate] = useState("");

  const handleChange = (event: any, selectedDate?: Date) => {
    setShowPicker(Platform.OS === "ios");
    if (selectedDate) {
      setDate(selectedDate);
      const formattedDate = selectedDate.toISOString().split("T")[0];
      setChosenDate(formattedDate);
      onDateChange(formattedDate);
    }
  };

  return (
    <View>
      {Platform.OS === "web" ? (
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 8,
            height: 52,
            justifyContent: "center",

            color: Colors.text,
            width: "100%",

            paddingLeft: 10,
          }}
          placeholder="DD/MM/YYYY"
          placeholderTextColor={Colors.text}
          value={chosenDate}
          onChangeText={(text) => {
            setChosenDate(text);
            onDateChange(text);
          }}
          keyboardType="default"
          inputMode="numeric"
          onFocus={(e) => {
            (e.target as unknown as HTMLInputElement).type = "date";
          }}
        />
      ) : (
        <>
          <TouchableOpacity
            onPress={() => setShowPicker(true)}
            style={{
              borderWidth: 1,
              borderColor: Colors.border,
              borderRadius: 8,
              height: 52,
              justifyContent: "center",
              padding: 10,
              marginLeft: 16,
              width: 358,
            }}
          >
            <Text style={{ color: Colors.text }}>
              {chosenDate || "DD/MM/YYYY"}
            </Text>
          </TouchableOpacity>
          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={handleChange}
              maximumDate={new Date()}
            />
          )}
        </>
      )}
    </View>
  );
};

export default BirthdayInput;
