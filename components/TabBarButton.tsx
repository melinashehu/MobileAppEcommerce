import {
  Pressable,
  StyleSheet,
  Text,
  GestureResponderEvent,
} from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import Icon from "./Icons";

type Props = {
  onPress: (event: GestureResponderEvent) => void;
  onLongPress: (event: GestureResponderEvent) => void;
  isFocused: boolean;
  routeName: string;
  label: string;
};

const TabBarButton = (props: Props) => {
  const { onPress, onLongPress, isFocused, routeName, label } = props;

  const IconComponent = Icon[routeName as keyof typeof Icon] || (() => null);
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tabBarBtn}
    >
      <IconComponent focused={isFocused} />

      <Text
        style={[
          styles.labelText,
          { color: isFocused ? Colors.iconColor : Colors.menutext },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default TabBarButton;

const styles = StyleSheet.create({
  tabBarBtn: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
    marginTop: 8,
  },
  labelText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
