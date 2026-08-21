import { useCreateProduct, useUpdateProduct, useFetchProductID, useDeleteProduct } from '@/api/products';
import Button from '@/components/Button';
import * as ImagePicker from 'expo-image-picker';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Formik, FormikHelpers } from 'formik';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Yup from 'yup';

const defaultImage = 'https://notjustdev-dummy.s3.us-east-2.amazonaws.com/food/default.png';

type InitialCreate = {
    image: string | null;
    name: string;
    price: string;
};

const productSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    price: Yup.number()
        .typeError('Price must be a valid number')
        .positive('Price must be greater than 0')
        .required('Price is required'),
});

const Create = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const isUpdating = !!id;

    const { mutate: insertProduct } = useCreateProduct();
    const { mutate: updateProduct } = useUpdateProduct();
    const {mutate: deleteProduct}=useDeleteProduct();
    const { data: product, isLoading: isFetchingProduct } = useFetchProductID(Number(id));

    const pickImage = async (setFieldValue: (field: string, value: any) => void) => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setFieldValue('image', result.assets[0].uri);
        }
    };

    const onSubmit = (
        values: InitialCreate,
        { resetForm }: FormikHelpers<InitialCreate>
    ) => {
        if (isUpdating) {
            updateProduct(
                {
                    id: Number(id),
                    name: values.name,
                    price: parseFloat(values.price),
                    image: values.image || product?.image || defaultImage,
                },
                {
                    onSuccess: () => {
                        resetForm();
                        router.back();
                    },
                    onError: (error) => {
                        Alert.alert('Error', error.message || 'Failed to update product');
                    },
                }
            );
        } else {
            insertProduct(
                {
                    name: values.name,
                    price: parseFloat(values.price),
                    image: values.image,
                },
                {
                    onSuccess: () => {
                        resetForm();
                        router.back();
                    },
                    onError: (error) => {
                        Alert.alert('Error', error.message || 'Failed to create product');
                    },
                }
            );
        }
    };

    const onDelete = () => {
        deleteProduct(Number(id),{
            onSuccess:()=>{
                router.push("/(admin)");
            }
        })
    };

    const confirmDelete = () => {
        Alert.alert("Confirm", "Are you sure you wanna delete this product", [
            {
                text: "Delete",
                style: "destructive",
                onPress: () => onDelete(),
            },
            {
                text: "Cancel"
            }
        ]);
    };

    if (isUpdating && isFetchingProduct) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#3b82f6" />
            </View>
        );
    }

    return (
        <Formik
            initialValues={{
                image: product?.image || null,
                name: product?.name || '',
                price: product?.price ? String(product.price) : '',
            }}
            enableReinitialize
            validationSchema={productSchema}
            onSubmit={onSubmit}
        >
            {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => (
                <View style={styles.container}>
                    <Stack.Screen options={{ title: isUpdating ? "Update Product" : "Create Product" }} />
                    <Image
                        source={{ uri: values.image || defaultImage }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                    <Text
                        onPress={() => pickImage(setFieldValue)}
                        style={styles.textButton}
                    >
                        Select Image
                    </Text>

                    <Text style={styles.label}>Name</Text>
                    <TextInput
                        placeholder="Margarita..."
                        style={styles.input}
                        value={values.name}
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                    />
                    {touched.name && errors.name && (
                        <Text style={styles.errorText}>{errors.name}</Text>
                    )}

                    <Text style={styles.label}>Price ($)</Text>
                    <TextInput
                        placeholder="9.99"
                        style={styles.input}
                        keyboardType="decimal-pad"
                        value={values.price}
                        onChangeText={handleChange('price')}
                        onBlur={handleBlur('price')}
                    />
                    {touched.price && errors.price && (
                        <Text style={styles.errorText}>{errors.price}</Text>
                    )}

                    <Button text={isUpdating ? "Update" : "Create"} onPress={handleSubmit as any} />
                    {isUpdating && <Text style={styles.textButton} onPress={confirmDelete}>Delete</Text>}
                </View>
            )}
        </Formik>
    );
};

export default Create;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
        justifyContent: 'center',
    },
    image: {
        width: '50%',
        aspectRatio: 1,
        alignSelf: 'center',
    },
    textButton: {
        alignSelf: 'center',
        fontWeight: 'bold',
        color: "#3b82f6",
        marginVertical: 10,
    },
    input: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
    },
    label: {
        paddingVertical: 10,
        color: 'grey',
        fontSize: 16,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
    },
});