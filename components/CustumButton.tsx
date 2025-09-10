import { Colors } from "@/constants/Colors";
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from "react-native";
import React from "react";
import { ButtonVariant, ButtonSize } from "@/constants/ButtonEnums";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = ({
  title,
  onPress,
  loading = false,
  variant = ButtonVariant.Contained,
  size = ButtonSize.Default,
}: Props) => {
  const getButtonStyle = () => {
    let baseStyle;
    switch (variant) {
      case ButtonVariant.Text:
        baseStyle = styles.textButton;
        break;
      case ButtonVariant.Outlined:
        baseStyle = styles.outlinedButton;
        break;
      case ButtonVariant.Delete:
        baseStyle = styles.dangerButton;
        break;
      case ButtonVariant.Contained:
      default:
        baseStyle = styles.containedButton;
    }

    const sizeStyle = size === ButtonSize.Large ? styles.largeButton : {};

    return [baseStyle, sizeStyle];
  };

  const getTextStyle = () => {
    let baseStyle;
    switch (variant) {
      case ButtonVariant.Text:
        baseStyle = styles.textVariant;
        break;
      case ButtonVariant.Outlined:
        baseStyle = styles.outlinedText;
        break;
      case ButtonVariant.Delete:
        baseStyle = styles.dangerText;
        break;
      case ButtonVariant.Contained:
      default:
        baseStyle = styles.containedText;
    }

    const sizeStyle = size === ButtonSize.Large ? styles.largeText : {};

    return [baseStyle, sizeStyle];
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.buttonBase, getButtonStyle()]}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={Colors.textbuttonColor} />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  buttonBase: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  containedButton: {
    backgroundColor: Colors.button,
  },
  outlinedButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: "transparent",
  },
  textButton: {
    backgroundColor: "transparent",
  },
  containedText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.textbuttonColor,
  },
  outlinedText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },
  textVariant: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },
  dangerButton: {
    backgroundColor: Colors.error,
  },
  dangerText: {
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },

  largeButton: {
    paddingHorizontal: 64,
    paddingVertical: 12,
  },
  largeText: {
    paddingHorizontal: 0,
  },
});
