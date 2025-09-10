import { Image } from "react-native";

const Icon = {
  home: ({ focused }: { focused: boolean }) => (
    <Image
      source={
        focused
          ? require("@/assets/images/homeActive.png")
          : require("@/assets/images/home.png")
      }
      resizeMode="contain"
      style={{ width: 24, height: 24 }}
    />
  ),

  bank: ({ focused }: { focused: boolean }) => (
    <Image
      source={
        focused
          ? require("@/assets/images/bankActive.png")
          : require("@/assets/images/bank.png")
      }
      resizeMode="contain"
      style={{ width: 24, height: 24 }}
    />
  ),

  profile: ({ focused }: { focused: boolean }) => (
    <Image
      source={
        focused
          ? require("@/assets/images/profileActive.png")
          : require("@/assets/images/profileTab.png")
      }
      resizeMode="contain"
      style={{ width: 24, height: 24 }}
    />
  ),
};

export default Icon;
