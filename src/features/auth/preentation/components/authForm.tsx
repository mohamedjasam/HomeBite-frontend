import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../../../shared/theme/colors';

const { width } = Dimensions.get('window');

export const AuthForm = () => {
    const handleGoogleLogin = () => {
        // Logic to be implemented later
        console.log('Login with Google pressed');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Sign in to continue your delicious journey.</Text>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.googleButton}
                    onPress={handleGoogleLogin}
                    activeOpacity={0.8}
                >
                    <AntDesign name="google" size={24} color={colors.text.inverted} style={styles.icon} />
                    <Text style={styles.buttonText}>Continue with Google</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text.primary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: colors.text.secondary,
        marginBottom: 40,
        textAlign: 'center',
        lineHeight: 24,
    },
    buttonContainer: {
        width: '100%',
        gap: 16,
    },
    googleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.social.google,
        paddingVertical: 16,
        borderRadius: 12,
        width: '100%',
        elevation: 2,
        shadowColor: colors.social.google,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    icon: {
        marginRight: 12,
    },
    buttonText: {
        color: colors.text.inverted,
        fontSize: 16,
        fontWeight: '600',
    },
});
