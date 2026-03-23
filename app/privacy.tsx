import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';

export default function PrivacyPolicyScreen() {
  const { colors } = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Privacy Policy' }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>Privacy Policy</Text>
          <Text style={[styles.lastUpdated, { color: colors.textSecondary }]}>
            Last Updated: March 2026
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>1. Introduction</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            SafeLink is a personal safety application designed to help users protect themselves in emergency situations. Your privacy and security are our top priorities.
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>2. Data We Collect</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            • Phone number for authentication{'\n'}
            • Trusted contacts you add{'\n'}
            • Location data (only when SOS is triggered){'\n'}
            • Profile information you provide
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>3. How We Use Your Data</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            • To send emergency alerts to your trusted contacts{'\n'}
            • To authenticate your account{'\n'}
            • To provide location services during emergencies{'\n'}
            • To improve our services
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>4. Data Storage & Security</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            All data is encrypted and stored securely. We use industry-standard security measures to protect your information. Your location data is only stored temporarily during active SOS events.
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>5. Data Sharing</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            We do NOT sell your data to third parties. Your data is only shared with:
            • Your designated trusted contacts (during SOS){'\n'}
            • Emergency services (if you explicitly choose){'\n'}
            • Service providers (for app functionality, under strict confidentiality)
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>6. Your Rights</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            You have the right to:{'\n'}
            • Access your data{'\n'}
            • Delete your account and all associated data{'\n'}
            • Export your data{'\n'}
            • Withdraw consent at any time
          </Text>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>7. Contact Us</Text>
          <Text style={[styles.text, { color: colors.textSecondary }]}>
            For privacy concerns or data deletion requests, please contact us through the app's support channel.
          </Text>

          <View style={[styles.disclaimerBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.disclaimerTitle, { color: colors.text }]}>Legal Disclaimer</Text>
            <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
              This app is a personal safety tool only. It does not facilitate any illegal activities. Using this app for illegal purposes is strictly prohibited.
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 14,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    lineHeight: 22,
  },
  disclaimerBox: {
    marginTop: 32,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
