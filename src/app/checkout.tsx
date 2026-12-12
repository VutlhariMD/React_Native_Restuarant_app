// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   StyleSheet,
//   ActivityIndicator,
// } from 'react-native';
// import { useRouter, Redirect } from 'expo-router';
// import { useAuth } from './context/AuthContext';
// import { useCartStore } from '../store/useCartStore';

// export default function CheckoutScreen() {
//   const router = useRouter();
//   const { user, profile } = useAuth();
//   const { items, getCartTotal, clearCart } = useCartStore();

//   // Only registered users can access Checkout
//   if (!user || !profile) {
//     return <Redirect href="/(auth)/login" />;
//   }

//   const [deliveryAddress, setDeliveryAddress] = useState(profile.address);
//   const [cardHolder, setCardHolder] = useState(profile.card_holder);
//   const [cardNumber, setCardNumber] = useState(`•••• •••• •••• ${profile.card_last4}`);
//   const [cardExpiry, setCardExpiry] = useState(profile.card_expiry);
//   const [processing, setProcessing] = useState(false);

//   const totalAmount = getCartTotal();

//   const handlePlaceOrder = async () => {
//     if (!deliveryAddress.trim()) {
//       Alert.alert('Missing Address', 'Please enter a delivery drop-off address.');
//       return;
//     }
//     if (!cardNumber.trim() || !cardExpiry.trim()) {
//       Alert.alert('Missing Payment', 'Please select or enter a valid payment card.');
//       return;
//     }

//     setProcessing(true);

//     // Order payload ready for your database & payment API
//     const orderPayload = {
//       orderId: `ORD-${Date.now()}`,
//       userId: user.id, // Links order to user UID
//       customerName: profile.name,
//       customerSurname: profile.surname,
//       contactNumber: profile.contact_number,
//       deliveryAddress: deliveryAddress.trim(),
//       paymentCardLast4: cardNumber.replace(/\s+/g, '').slice(-4),
//       items,
//       totalAmount,
//       status: 'confirmed',
//       createdAt: new Date().toISOString(),
//     };

//     // Simulate payment gateway processing delay
//     setTimeout(() => {
//       console.log('Order Submitted:', JSON.stringify(orderPayload, null, 2));
//       setProcessing(false);
//       clearCart();
//       Alert.alert(
//         'Order Placed Successfully!',
//         `Order ${orderPayload.orderId} for R${totalAmount.toFixed(2)} is being prepared for delivery to ${deliveryAddress}.`,
//         [{ text: 'Back to Menu', onPress: () => router.replace('/(tabs)') }]
//       );
//     }, 1000);
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Checkout</Text>

//       {/* Customer Info Summary */}
//       <View style={styles.card}>
//         <Text style={styles.sectionTitle}>Customer Details</Text>
//         <Text style={styles.infoText}>
//           {profile.name} {profile.surname}
//         </Text>
//         <Text style={styles.infoSubtext}>{profile.contact_number}</Text>
//       </View>

//       {/* Editable Drop-Off Address */}
//       <View style={styles.card}>
//         <Text style={styles.sectionTitle}>Drop-off Address</Text>
//         <Text style={styles.helperText}>
//           Your registered address is loaded by default. Edit below to deliver elsewhere:
//         </Text>
//         <TextInput
//           style={styles.input}
//           value={deliveryAddress}
//           onChangeText={setDeliveryAddress}
//           placeholder="Enter street address"
//           multiline
//         />
//       </View>

//       {/* Editable Payment Card */}
//       <View style={styles.card}>
//         <Text style={styles.sectionTitle}>Payment Card</Text>
//         <Text style={styles.helperText}>
//           Using your saved card. You can replace the details below to pay with another card:
//         </Text>
//         <TextInput
//           style={styles.input}
//           value={cardHolder}
//           onChangeText={setCardHolder}
//           placeholder="Cardholder Name"
//         />
//         <TextInput
//           style={styles.input}
//           value={cardNumber}
//           onChangeText={setCardNumber}
//           placeholder="Card Number (e.g., 4242 4242 4242 4242)"
//           keyboardType="numeric"
//         />
//         <TextInput
//           style={styles.input}
//           value={cardExpiry}
//           onChangeText={setCardExpiry}
//           placeholder="Expiry (MM/YY)"
//           maxLength={5}
//         />
//       </View>

//       {/* Order Summary */}
//       <View style={styles.card}>
//         <Text style={styles.sectionTitle}>Order Summary ({items.length} item(s))</Text>
//         {items.map((item) => (
//           <View key={item.cartItemId} style={styles.summaryRow}>
//             <Text style={styles.summaryItemName}>
//               {item.quantity}x {item.menuItem.name}
//             </Text>
//             <Text style={styles.summaryItemPrice}>
//               R{(item.unitTotal * item.quantity).toFixed(2)}
//             </Text>
//           </View>
//         ))}
//         <View style={styles.totalRow}>
//           <Text style={styles.totalLabel}>Total Payable</Text>
//           <Text style={styles.totalValue}>R{totalAmount.toFixed(2)}</Text>
//         </View>
//       </View>

//       <TouchableOpacity
//         style={styles.placeOrderBtn}
//         onPress={handlePlaceOrder}
//         disabled={processing || items.length === 0}
//       >
//         {processing ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.placeOrderText}>
//             Place Order • R{totalAmount.toFixed(2)}
//           </Text>
//         )}
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 16, backgroundColor: '#f8f9fa', flexGrow: 1 },
//   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#111' },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 14,
//     marginBottom: 14,
//     borderWidth: 1,
//     borderColor: '#eee',
//   },
//   sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#111' },
//   infoText: { fontSize: 15, fontWeight: '600', color: '#222' },
//   infoSubtext: { fontSize: 14, color: '#666', marginTop: 2 },
//   helperText: { fontSize: 12, color: '#666', marginBottom: 10 },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 15,
//     marginBottom: 10,
//     backgroundColor: '#fff',
//   },
//   summaryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 6,
//   },
//   summaryItemName: { fontSize: 14, color: '#333', flex: 1, paddingRight: 8 },
//   summaryItemPrice: { fontSize: 14, fontWeight: '600', color: '#333' },
//   totalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     borderTopWidth: 1,
//     borderColor: '#eee',
//     paddingTop: 10,
//     marginTop: 8,
//   },
//   totalLabel: { fontSize: 17, fontWeight: 'bold' },
//   totalValue: { fontSize: 18, fontWeight: 'bold', color: '#16a34a' },
//   placeOrderBtn: {
//     backgroundColor: '#16a34a',
//     padding: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 8,
//     marginBottom: 32,
//   },
//   placeOrderText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
// });

export default function CheckoutPlaceholder() {
  return null;
}
