import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export function LegalDisclaimer() {
  const { colors, isDark } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.disclaimerBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Legal Disclaimer</Text>
        <Text style={[styles.text, { color: colors.textSecondary }]}>
          This app is a personal safety tool designed to help users protect themselves in dangerous situations. It is intended ONLY for emergency use and personal safety purposes.
        </Text>
        <Text style={[styles.text, { color: colors.textSecondary }]}>
          This app does NOT facilitate, encourage, or enable any illegal activities. Using this app for illegal purposes is strictly prohibited and may be illegal in your jurisdiction.
        </Text>
        <Text style={[styles.text, { color: colors.textSecondary }]}>
          The developers and operators of this app assume no liability for misuse of the app or any actions taken based on information provided through this app.
        </Text>
        <Text style={[styles.text, { color: colors.textSecondary }]}>
          By using this app, you agree to use it responsibly and only for lawful personal safety purposes.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  disclaimerBox: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
});
