import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LegalDisclaimer } from '@/components/ui/LegalDisclaimer';
import { useAppStore } from '@/store/useAppStore';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signInWithPhone, verifyOTP, loading } = useAuth();
  const { hasAcceptedPrivacy, setHasAcceptedPrivacy, setOnboarded } = useAppStore();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [privacyChecked, setPrivacyChecked] = useState(hasAcceptedPrivacy);
  const [error, setError] = useState('');

  const handleSendOTP = async () => {
    if (!privacyChecked) {
      Alert.alert('Required', 'Please accept the privacy policy to continue.');
      return;
    }
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    const { error } = await signInWithPhone('+91' + phone);
    if (error) {
      Alert.alert('Error', error.message);
    } else {
      setStep('otp');
      setError('');
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length < 6) {
      setError('Please enter the 6-digit code');
      return;
    }

    const { error } = await verifyOTP('+91' + phone, otp);
    if (error) {
      Alert.alert('Error', 'Invalid code. Please try again.');
    } else {
      setOnboarded(true);
      router.replace('/(tabs)');
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={[styles.logo, { color: colors.primary }]}>SafeLink</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
          Your Personal Safety Companion
        </Text>
      </View>

      <LegalDisclaimer />

      <View style={[styles.form, { backgroundColor: colors.card }]}>
        <Text style={[styles.formTitle, { color: colors.text }]}>
          {step === 'phone' ? 'Enter Phone Number' : 'Enter OTP'}
        </Text>

        {step === 'phone' ? (
          <>
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 9876543210"
              keyboardType="phone-pad"
              error={error}
            />

            <View style={styles.checkboxContainer}>
              <TouchableOpacity
                onPress={() => setPrivacyChecked(!privacyChecked)}
                style={styles.checkbox}
              >
                <View
                  style={[
                    styles.checkboxBox,
                    {
                      backgroundColor: privacyChecked ? colors.primary : 'transparent',
                      borderColor: privacyChecked ? colors.primary : colors.border,
                    },
                  ]}
                >
                  {privacyChecked && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={[styles.checkboxLabel, { color: colors.textSecondary }]}>
                  I agree to the{' '}
                  <Text
                    style={{ color: colors.primary }}
                    onPress={() => router.push('/privacy')}
                  >
                    Privacy Policy
                  </Text>{' '}
                  and legal disclaimer
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              title="Send OTP"
              onPress={handleSendOTP}
              loading={loading}
            />
          </>
        ) : (
          <>
            <Input
              label="Verification Code"
              value={otp}
              onChangeText={setOtp}
              placeholder="Enter 6-digit code"
              keyboardType="number-pad"
              error={error}
            />

            <Button
              title="Verify"
              onPress={handleVerifyOTP}
              loading={loading}
            />

            <TouchableOpacity onPress={() => setStep('phone')}>
              <Text style={[styles.resendText, { color: colors.primary }]}>
                Change phone number
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <Text style={[styles.footerText, { color: colors.textSecondary }]}>
        By using this app, you agree to use it only for personal safety purposes.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    fontSize: 42,
    fontWeight: '800',
  },
  tagline: {
    fontSize: 16,
    marginTop: 8,
  },
  form: {
    padding: 20,
    borderRadius: 16,
    marginTop: 16,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  checkboxContainer: {
    marginBottom: 20,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  resendText: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
    fontWeight: '500',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 12,
  },
});
