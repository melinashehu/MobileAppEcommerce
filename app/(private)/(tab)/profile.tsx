import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "@react-navigation/elements";
import { Colors } from "@/constants/Colors";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { router } from "expo-router";
import Header from "../../../components/Header";
import { Image } from "react-native";
const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const handleLogout = () => {
    logout();
    router.push("/login");
  };
  if (!user) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.headerProfile}>
        <Header title="Profile" showLine />
        <View style={styles.profileIcon}>
          <View style={styles.profileAvatar}>
            <View style={styles.iconProfile}>
              <Image
                source={require("@/assets/images/profile.png")}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.profileForm}>
        <View style={styles.profileField}>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Full name</Text>
            <Text style={styles.data}>{user.firstName}</Text>
          </View>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.data}>{user.email}</Text>
          </View>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Birthday</Text>
            <Text style={styles.data}>{user.birthdate}</Text>
          </View>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.data}>{user.phone}</Text>
          </View>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Username</Text>
            <Text style={styles.data}>{user.username}</Text>
          </View>
          <View style={styles.inputForm}>
            <Text style={styles.label}>Datelindja</Text>
            <Text style={styles.data}>{user.birthdate}</Text>
          </View>
        </View>
      </View>
      <View style={styles.profileBtn}>
        <View style={styles.logoutBtn}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color={Colors.error} />

            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default Profile;
const styles = StyleSheet.create({
  container: {
    display: "flex",

    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
    gap: 24,
  },
  profileIcon: {
    alignItems: "center",
  },

  profileAvatar: {
    borderRadius: 171 / 2,
    backgroundColor: Colors.iconColor2,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 52,
    paddingVertical: 52,
  },

  iconProfile: {
    backgroundColor: Colors.background,
    borderRadius: 40,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  profileForm: {
    backgroundColor: Colors.iconColor2,
    borderRadius: 8,
    display: "flex",
    justifyContent: "space-between",

    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  profileField: {
    gap: 24,
  },
  inputForm: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  data: {
    color: Colors.text,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  label: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.label,
  },
  headerProfile: {
    gap: 32,
  },
  profileBtn: {
    borderRadius: 8,
    backgroundColor: Colors.iconColor2,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  logoutBtn: {
    padding: 17,
  },
  logoutButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 120,
    gap: 10,
  },
  logoutText: {
    color: Colors.error,
  },
});
