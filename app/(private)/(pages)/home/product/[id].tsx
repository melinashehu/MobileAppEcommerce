import React, { useEffect, useMemo, useState } from "react";

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { deleteProduct } from "@/api/productApi";
import { addTransaction } from "@/api/transactionApi";
import { BankAccount, getAllBankAccounts, updateBank } from "@/api/bankApi";
import axiosInstance from "@/api/axiosInstance";
import DeleteModal from "@/components/DeleteModal";
import PaymentModal from "@/components/PaymentModal";

const SelectedProduct = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isPaymentVisible, setPaymentVisible] = useState(false);
  const [banks, setBanks] = useState<BankAccount[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;

        const res = await axiosInstance.get(`/product/${id}`);

        if (res.data?.status) {
          setProduct(res.data.resultData);
        } else {
          Alert.alert("Kujdes", "Produkti nuk u gjet!");
        }
      } catch (error) {
        console.error("Gabim gjatë marrjes së produktit:", error);

        Alert.alert("Gabim", "Nuk arrita të marr produktin.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    (async () => {
      try {
        const res = await getAllBankAccounts();
        setBanks(res.data.resultData.data ?? []);
      } catch (error) {
        console.error("Error fetching banks:", error);
      }
    })();
  }, []);

  const productName = useMemo(() => product?.name ?? "", [product]);
  const productPrice = useMemo(() => Number(product?.price ?? 0), [product]);
  const productDesc = useMemo(() => {
    const s = product?.shortDescription ?? "";
    const l = product?.longDescription ?? "";
    const combined = `${s}${s && l ? "\n\n" : ""}${l}`.trim();
    return combined.length ? combined : "No description";
  }, [product]);

  const productImage = useMemo(
    () => product?.imagePath ?? undefined,
    [product]
  );

  const handlePaymentConfirm = async (method: string) => {
    const selectedBank = banks.find((bank) => bank.name === method);

    if (!selectedBank) {
      Alert.alert("Gabim", "Banka e zgjedhur nuk u gjet.");

      return;
    }

    try {
      await addTransaction({
        bankAccountId: selectedBank.id!,

        action: 1,

        amount: productPrice,

        description: `${productName}`,

        isActive: true,
      });

      const updatedBank: BankAccount = {
        ...selectedBank,

        balance: selectedBank.balance - productPrice,
      };

      await updateBank(selectedBank.id!, updatedBank);

      setBanks((prev) =>
        prev.map((b) => (b.id === selectedBank.id ? updatedBank : b))
      );

      setPaymentVisible(false);

      Alert.alert("Sukses", "Pagesa u realizua me sukses!");

      router.replace("/home");
    } catch (error) {
      console.error("Payment failed:", error);

      Alert.alert("Gabim", "Pagesa dështoi. Provo përsëri.");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(Number(id));

      setModalVisible(false);

      router.replace("/home");
    } catch (error) {
      console.error("Error deleting product:", error);

      Alert.alert("Gabim", "Fshirja dështoi.");
    }
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (!product) {
    return (
      <View
        style={[
          styles.container,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <Text style={{ color: Colors.text }}>Product not found!</Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {productImage ? (
            <Image
              source={{ uri: productImage }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : null}

          <View style={styles.headerbtn}>
            <TouchableOpacity style={styles.back} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={16} color={Colors.text} />
            </TouchableOpacity>

            <View style={styles.headerbtnED}>
              <TouchableOpacity
                style={styles.delete}
                onPress={() => setModalVisible(true)}
              >
                <Image
                  source={require("@/assets/images/deleteBank.png")}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.edit}
                onPress={() =>
                  router.push({
                    pathname: "/home/product/edit/[id]",

                    params: { id: String(id) },
                  })
                }
              >
                <Image
                  source={require("@/assets/images/edit.png")}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{productName}</Text>
            <Text style={styles.price}>{productPrice}</Text>
            <Text style={styles.description}>{productDesc}</Text>
          </View>
        </ScrollView>

        <View style={styles.buyBtnContainer}>
          <TouchableOpacity
            style={styles.buybtn}
            onPress={() => setPaymentVisible(true)}
          >
            <Text style={styles.buybtntext}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      <DeleteModal
        open={isModalVisible}
        name={productName}
        type="product"
        onCancel={() => setModalVisible(false)}
        onDelete={handleDelete}
      />

      <PaymentModal
        open={isPaymentVisible}
        onClose={() => setPaymentVisible(false)}
        bankAccounts={banks}
        onConfirm={handlePaymentConfirm}
        onSuccess={() => {
          router.replace("/home");
        }}
      />
    </>
  );
};

export default SelectedProduct;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    flex: 1,
  },

  image: {
    height: 495,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginBottom: 18,
  },

  headerbtn: {
    position: "absolute",
    top: 10,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 250,
  },

  headerbtnED: {
    flexDirection: "row",
    gap: 8,
  },

  back: {
    backgroundColor: Colors.button2,
    borderRadius: 16,
    paddingHorizontal: 9.18,
    paddingVertical: 8.5,
    justifyContent: "center",
  },

  delete: {
    backgroundColor: Colors.button2,
    borderRadius: 16,
    paddingHorizontal: 9.18,
    paddingVertical: 8.5,
    justifyContent: "center",
  },

  edit: {
    backgroundColor: Colors.button2,
    borderRadius: 16,
    paddingHorizontal: 9.18,
    paddingVertical: 8.5,
    justifyContent: "center",
  },

  info: {
    padding: 16,
    gap: 16,
  },

  name: {
    fontSize: 24,
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },

  price: {
    color: Colors.text,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
  },

  description: {
    fontSize: 14,
    color: Colors.paragraph,
    marginBottom: 20,
    fontFamily: "Inter_400Regular",
  },

  buyBtnContainer: {
    marginBottom: 44,
    marginTop: 12,
    paddingHorizontal: 16,
  },

  buybtn: {
    backgroundColor: Colors.button,
    paddingVertical: 15,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  buybtntext: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.background,
  },
});
