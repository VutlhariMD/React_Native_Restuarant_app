import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    return (
        <View>
            <Text>Welcome back</Text>
            <Text>Please sign in to order food</Text>
            <Text>Username</Text>
            <TextInput
                placeholder='Please enter username'
                value={email}
                onChangeText={setEmail}
                keyboardType='email-address'
            />
            <Text>Password</Text>
            <TextInput
                placeholder='••••••••'
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <TouchableOpacity>
                <Text>Sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity>
                <Text>
                    Don't have an account? <Text>Create an account</Text>
                </Text>
            </TouchableOpacity>
        </View>
    )

}