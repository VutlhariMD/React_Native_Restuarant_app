import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterScreen(){
 
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');


return (
    <ScrollView>
       <Text >Create Account</Text>

      <Text >Personal & Contact Details</Text>
      <TextInput  placeholder="First Name" value={name} onChangeText={setName} />
      <TextInput  placeholder="Surname" value={surname} onChangeText={setSurname} />
      <TextInput
       
        placeholder="Email Address"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
       
        placeholder="Password (min 6 characters)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
 
        placeholder="Contact Number (e.g., 082 123 4567)"
        keyboardType="phone-pad"
        value={contactNumber}
        onChangeText={setContactNumber}
      />
      <TextInput
   
        placeholder="Default Delivery Address"
        value={address}
        onChangeText={setAddress}
      />

      <Text >Payment Card (Test Card Allowed)</Text>
\
        placeholder="Cardholder Name"
        value={cardHolder}
      <TextInput
   
        placeholder="Expiry (MM/YY)"
        maxLength={5}
        value={cardExpiry}
        onChangeText={setCardExpiry}
      />

      <TouchableOpacity>
        <Text>Register</Text>
    
      </TouchableOpacity>

    </ScrollView>

)

}