import React from 'react';
import { Dimensions, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../../shared/theme/colors';
import { AuthForm } from '../components/authForm';

const { width, height } = Dimensions.get('window');

export const LoginScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            <View style={styles.content}>
                {/* Decorative Circle/Header Area - placeholder for Logo */}
                <View style={styles.headerDecoration}>
                    <View style={styles.circle} />
                </View>

                <View style={styles.formSection}>
                    <AuthForm />
                </View>

                {/* Footer info or terms */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        By continuing, you agree to our Terms & Privacy Policy
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerDecoration: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // This would ideally hold the logo
    },
    circle: {
        width: width * 0.4,
        height: width * 0.4,
        borderRadius: (width * 0.4) / 2,
        backgroundColor: colors.primary,
        opacity: 0.1, // Subtle background element
        justifyContent: 'center',
        alignItems: 'center',
    },
    formSection: {
        flex: 1,
        width: '100%',
        justifyContent: 'flex-start',
        paddingTop: 20,
    },
    footer: {
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: colors.text.secondary,
        textAlign: 'center',
    }
});
