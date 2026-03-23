import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAppStore, ThemeMode } from '@/store/useAppStore';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';

const THEMES: { value: ThemeMode; label: string; description: string }[] = [
  { value: 'light', label: 'Light', description: 'Clean white theme' },
  { value: 'dark', label: 'Dark', description: 'Easy on the eyes' },
  { value: 'amoled', label: 'AMOLED', description: 'Pure black for OLED screens' },
  { value: 'system', label: 'System', description: 'Follow device settings' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { theme, setTheme, themeSettings, setFollowSystem, clearAllData } = useAppStore();
  const { signOut } = useAuth();

  const handleThemeChange = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    setFollowSystem(newTheme === 'system');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/login');
          },
        },
      ]
    );
  };

  const handleDeleteData = () => {
    Alert.alert(
      'Delete All Data',
      'This will remove all your saved data including trusted contacts. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            clearAllData();
            Alert.alert('Done', 'All local data has been deleted.');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        
        <Card style={styles.themeCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Theme</Text>
          {THEMES.map((t) => (
            <TouchableOpacity
              key={t.value}
              style={[
                styles.themeOption,
                {
                  backgroundColor: theme === t.value ? colors.primary + '20' : 'transparent',
                  borderColor: theme === t.value ? colors.primary : colors.border,
                },
              ]}
              onPress={() => handleThemeChange(t.value)}
            >
              <View style={styles.themeOptionContent}>
                <Text style={[styles.themeLabel, { color: colors.text }]}>{t.label}</Text>
                <Text style={[styles.themeDesc, { color: colors.textSecondary }]}>
                  {t.description}
                </Text>
              </View>
              {theme === t.value && (
                <Text style={[styles.checkmark, { color: colors.primary }]}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Privacy</Text>
        
        <Card>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => router.push('/privacy')}
          >
            <Text style={[styles.settingLabel, { color: colors.text }]}>Privacy Policy</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow} onPress={handleDeleteData}>
            <Text style={[styles.settingLabel, { color: colors.error }]}>Delete All Data</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>
          </TouchableOpacity>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Account</Text>
        
        <Card>
          <TouchableOpacity style={styles.settingRow} onPress={handleLogout}>
            <Text style={[styles.settingLabel, { color: colors.error }]}>Logout</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>
          </TouchableOpacity>
        </Card>

        <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.appName, { color: colors.text }]}>SafeLink</Text>
          <Text style={[styles.version, { color: colors.textSecondary }]}>Version 1.0.0</Text>
          <Text style={[styles.disclaimer, { color: colors.textSecondary }]}>
            Personal safety tool only. Does not facilitate any illegal activity.
          </Text>
        </View>

        <View style={[styles.legalBox, { backgroundColor: colors.primary + '15', borderColor: colors.primary }]}>
          <Text style={[styles.legalTitle, { color: colors.primary }]}>Legal Disclaimer</Text>
          <Text style={[styles.legalText, { color: colors.textSecondary }]}>
            SafeLink is designed exclusively for personal safety and emergency preparedness. This app does not facilitate, encourage, or enable any illegal activities. Using this app for illegal purposes is strictly prohibited and may be illegal in your jurisdiction.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 12,
    marginLeft: 4,
  },
  themeCard: {
    padding: 0,
    overflow: 'hidden',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    padding: 16,
    paddingBottom: 12,
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    marginTop: 4,
  },
  themeOptionContent: {
    flex: 1,
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  themeDesc: {
    fontSize: 13,
  },
  checkmark: {
    fontSize: 18,
    fontWeight: '700',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(128,128,128,0.1)',
  },
  settingLabel: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 24,
    fontWeight: '300',
  },
  infoBox: {
    marginTop: 32,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
  },
  version: {
    fontSize: 14,
    marginTop: 4,
  },
  disclaimer: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 18,
  },
  legalBox: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  legalTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  legalText: {
    fontSize: 12,
    lineHeight: 18,
  },
});
