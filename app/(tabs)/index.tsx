import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Card } from '@/components/ui/Card';
import { LegalDisclaimer } from '@/components/ui/LegalDisclaimer';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface FeatureCardProps {
  title: string;
  icon: string;
  description: string;
  color: string;
  onPress: () => void;
}

function FeatureCard({ title, icon, description, color, onPress }: FeatureCardProps) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.featureCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={[styles.featureTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.featureDescription, { color: colors.textSecondary }]}>
        {description}
      </Text>
    </TouchableOpacity>
  );
}

export default function DashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.welcomeBox, { backgroundColor: colors.surface }]}>
        <Text style={[styles.welcomeTitle, { color: colors.text }]}>
          Welcome to SafeLink
        </Text>
        <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>
          Your personal safety companion. Stay protected, stay connected.
        </Text>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Quick Actions
      </Text>

      <View style={styles.grid}>
        <FeatureCard
          title="Report Incident"
          icon="📝"
          description="Document safety concerns"
          color="#FF4757"
          onPress={() => router.push('/report')}
        />
        <FeatureCard
          title="Emergency SOS"
          icon="🆘"
          description="One-tap emergency alert"
          color="#E74C3C"
          onPress={() => router.push('/sos')}
        />
        <FeatureCard
          title="Trusted Contacts"
          icon="👥"
          description="Manage emergency contacts"
          color="#3498DB"
          onPress={() => router.push('/contacts')}
        />
        <FeatureCard
          title="Resources"
          icon="📚"
          description="Safety guides & helplines"
          color="#27AE60"
          onPress={() => router.push('/resources')}
        />
      </View>

      <LegalDisclaimer />

      <View style={[styles.infoBox, { backgroundColor: colors.primary + '15', borderColor: colors.primary }]}>
        <Text style={[styles.infoTitle, { color: colors.primary }]}>Safety Tool Only</Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          SafeLink is designed exclusively for personal safety and emergency preparedness. This app does not facilitate any illegal activities.
        </Text>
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
  welcomeBox: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 15,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  featureCard: {
    width: CARD_WIDTH,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
    lineHeight: 18,
  },
  infoBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
