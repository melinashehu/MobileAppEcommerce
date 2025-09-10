import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
  TouchableOpacity,
  Image,
} from "react-native";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import * as ImagePicker from "expo-image-picker";
import { Dropdown } from "react-native-element-dropdown";
import AsyncStorage from "@react-native-async-storage/async-storage";

import InputField from "@/components/InputField";
import ScreenHeader from "@/components/ScreenHeader";
import { Colors } from "@/constants/Colors";
import { Category, getAllCategories } from "@/api/categoryApi";
import Button from "@/components/CustumButton";
import axiosInstance from "@/api/axiosInstance";
import { ButtonVariant } from "@/constants/ButtonEnums";

interface ImageFile {
  uri: string;
  name: string;
  type: string;
}

export interface ProductFormValues {
  Name: string;
  Description: string;
  CategoryId: number;
  Price: number;
  ImageUpload?: ImageFile | null;
}

interface AddEditProductProps {
  onSuccess?: () => void;
  productToEdit?: ProductFormValues & { id: number };
}

const schema = yup.object().shape({
  Name: yup.string().required("Product name is required"),
  Description: yup.string().required("Description is required"),
  CategoryId: yup
    .number()
    .required("Please select a category")
    .min(1, "Please select a valid category"),
  Price: yup.number().required("Price is required").min(0),
});

const AddEditProduct: React.FC<AddEditProductProps> = ({
  onSuccess,
  productToEdit,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm<ProductFormValues>({
    resolver: yupResolver(schema),
    defaultValues: productToEdit || {
      Name: "",
      Description: "",
      CategoryId: 0,
      Price: 0,
    },
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<any>(null);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    fetchCategories();
    requestPermission();
  }, []);

  useEffect(() => {
    if (productToEdit && categories.length > 0) {
      setValue("Name", productToEdit.Name);
      setValue("Description", productToEdit.Description);
      setValue("CategoryId", Number(productToEdit.CategoryId));
      setValue("Price", productToEdit.Price);
      if (productToEdit.ImageUpload?.uri) {
        setImage(productToEdit.ImageUpload.uri);
        setImageFile(productToEdit.ImageUpload);
      }
    }
  }, [productToEdit, categories, setValue]);

  const requestPermission = async () => {
    if (Platform.OS !== "web") {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission", "We need access to your photos.");
      }
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await getAllCategories();
      const cats = response.data.resultData.data.map((cat: Category) => ({
        ...cat,
        id: Number(cat.id),
      }));
      setCategories(cats);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleImagePick = async () => {
    try {
      let result;

      if (Platform.OS === "web") {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";

        input.onchange = (e: Event) => {
          const target = e.target as HTMLInputElement;
          if (target.files && target.files.length > 0) {
            const file = target.files[0];
            const reader = new FileReader();

            reader.onload = (event) => {
              if (event.target?.result) {
                setImage(event.target.result as string);

                const fileData = {
                  uri: event.target.result as string,
                  name: file.name,
                  type: file.type,
                };

                setImageFile(fileData);
                setValue("ImageUpload", fileData);
              }
            };

            reader.readAsDataURL(file);
          }
        };

        input.click();
        return;
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.7,
        });

        if (!result.canceled && result.assets[0]) {
          const selectedImage = result.assets[0];
          setImage(selectedImage.uri);

          const file = {
            uri: selectedImage.uri,
            name: selectedImage.uri.split("/").pop() || "product.jpg",
            type: `image/${selectedImage.uri.split(".").pop()}`,
          };

          setImageFile(file);
          setValue("ImageUpload", file);
        }
      }
    } catch (err) {
      console.error("Image pick error:", err);
      Alert.alert("Error", "Could not pick image.");
    }
  };

  const createFormData = async (data: ProductFormValues) => {
    const formData = new FormData();

    formData.append("Name", data.Name);

    const desc = data.Description.trim();
    const shortDesc = desc.slice(0, desc.length / 2).trim();
    const longDesc = desc.slice(desc.length / 2).trim();

    formData.append("ShortDescription", shortDesc);
    formData.append("LongDescription", longDesc);
    formData.append("CategoryId", data.CategoryId.toString());
    formData.append("Price", data.Price.toString());

    if (imageFile) {
      if (Platform.OS === "web") {
        const response = await fetch(imageFile.uri);
        const blob = await response.blob();
        formData.append("ImageUpload", blob, imageFile.name);
      } else {
        formData.append("ImageUpload", imageFile as any);
      }
    }

    return formData;
  };

  const onSubmit = async (data: ProductFormValues) => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Error", "Authentication required.");
        return;
      }

      const formData = await createFormData(data);

      let response;

      if (productToEdit) {
        response = await axiosInstance.put(
          `/product/${productToEdit.id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        response = await axiosInstance.post("/product", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        });
      }

      if (response.data.status) {
        reset();
        setImage(null);
        if (onSuccess) onSuccess();
      } else {
        Alert.alert("Error", response.data.message || "Operation failed");
      }
    } catch (error) {
      console.error("Submit error:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title={productToEdit ? "Edit Product" : "Create a product"}
        paragraph={
          productToEdit
            ? "Please complete all information to edit your product on the app"
            : "Please complete all fields to add your product."
        }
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
              name="Name"
              render={({ field: { onChange, value } }) => (
                <>
                  <InputField
                    placeholder="Product Name"
                    placeholderTextColor={Colors.text}
                    value={value}
                    onChangeText={onChange}
                  />
                  {errors.Name && (
                    <Text style={styles.error}>{errors.Name.message}</Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="Description"
              render={({ field: { onChange, value } }) => (
                <>
                  <InputField
                    placeholder="Description"
                    placeholderTextColor={Colors.text}
                    value={value}
                    onChangeText={onChange}
                    multiline
                    numberOfLines={8}
                  />
                  {errors.Description && (
                    <Text style={styles.error}>
                      {errors.Description.message}
                    </Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="CategoryId"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Category</Text>
                    <View>
                      <Dropdown
                        style={[
                          styles.dropdown,
                          isFocus && { borderColor: Colors.button },
                          value && !isFocus
                            ? { borderColor: Colors.button }
                            : {},
                        ]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        data={categories.map((cat) => ({
                          label: cat.code,
                          value: Number(cat.id),
                        }))}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus ? "Category" : "..."}
                        searchPlaceholder="Search..."
                        value={value}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item) => {
                          onChange(item.value);
                          setIsFocus(false);
                        }}
                      />
                    </View>
                  </View>
                  {errors.CategoryId && (
                    <Text style={styles.error}>
                      {errors.CategoryId.message}
                    </Text>
                  )}
                </>
              )}
            />

            <Controller
              control={control}
              name="Price"
              render={({ field: { onChange, value } }) => (
                <>
                  <View>
                    <Text style={styles.text}>Price</Text>
                    <InputField
                      placeholder="Price"
                      placeholderTextColor={Colors.text}
                      value={value.toString()}
                      onChangeText={(text) => onChange(Number(text))}
                      keyboardType="numeric"
                    />
                  </View>
                  {errors.Price && (
                    <Text style={styles.error}>{errors.Price.message}</Text>
                  )}
                </>
              )}
            />

            <View style={styles.imageUploadContainer}>
              <TouchableOpacity
                style={styles.imageUploadButton}
                onPress={handleImagePick}
              >
                <View style={styles.uploadContent}>
                  <View style={styles.uploadIcon}>
                    <Image
                      source={require("@/assets/images/upload.png")}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.imageUploadButtonText}>
                    {image ? "Change Image" : "Upload your image"}
                  </Text>
                </View>
              </TouchableOpacity>

              {image && (
                <View style={styles.imagePreviewContainer}>
                  <Image
                    source={{ uri: image }}
                    style={styles.imagePreview}
                    resizeMode="contain"
                  />
                  <TouchableOpacity
                    style={styles.removeImageButton}
                    onPress={() => {
                      setImage(null);
                      setImageFile(null);
                      setValue("ImageUpload", undefined);
                    }}
                  >
                    <Text style={styles.removeImageButtonText}>
                      Remove Image
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
        <View style={styles.actionBtn}>
          <Button
            title={productToEdit ? "Save" : "Add Product"}
            variant={ButtonVariant.Contained}
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  scrollContainer: {
    flex: 1,
    marginTop: 24,
  },
  inputsContainer: {
    gap: 16,
  },
  error: {
    color: Colors.error ?? Colors.background,
    fontSize: 14,
    marginBottom: 5,
  },

  dropdown: {
    height: 50,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 15,
    backgroundColor: Colors.background,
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
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 16,
    color: Colors.text,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: Colors.text,
  },
  uploadContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 90.5,
    paddingVertical: 11.5,
    gap: 8,
  },
  uploadIcon: {
    padding: 9.16,
    backgroundColor: Colors.button2,
    borderRadius: 15,
  },
  imageUploadContainer: {
    marginVertical: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  imageUploadButton: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,

    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  imageUploadButtonText: {
    color: Colors.text,
    fontFamily: "Inter_500Medium",
    display: "flex",
    fontSize: 14,
  },
  imagePreviewContainer: {
    marginTop: 10,
    alignItems: "center",
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  removeImageButton: {
    marginTop: 10,
    padding: 8,
    backgroundColor: Colors.error,
    borderRadius: 5,
  },
  removeImageButtonText: {
    color: Colors.text,
  },
  actionBtn: {
    paddingVertical: 44,
  },
});

export default AddEditProduct;
