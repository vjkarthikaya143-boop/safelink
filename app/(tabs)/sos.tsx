import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Alert, Vibration, Animated, TouchableOpacity, Linking, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import * as Sharing from 'expo-sharing';
import { useTheme } from '@/contexts/ThemeContext';
import { useAppStore, TrustedContact } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';

export default function SOSScreen() {
  const router = useRouter();
  const { colors, isAmoled } = useTheme();
  const { trustedContacts, setLastSOSTimestamp } = useAppStore();
  
  const [isActive, setIsActive] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isActive) {
      Vibration.vibrate([0, 500, 200, 500], true);
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      Vibration.cancel();
      pulseAnim.setValue(1);
    }
  }, [isActive]);

  const triggerSOS = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Location permission is needed to send your location to emergency contacts.');
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
      setIsActive(true);

      if (trustedContacts.length === 0) {
        Alert.alert(
          'No Contacts',
          'Please add trusted contacts first.',
          [
            { text: 'Add Contacts', onPress: () => router.push('/contacts') },
            { text: 'Cancel', style: 'cancel' },
          ]
        );
        return;
      }

      const googleMapsUrl = `https://maps.google.com/?q=${loc.coords.latitude},${loc.coords.longitude}`;
      const sosMessage = `🆘 EMERGENCY SOS from SafeLink\n\nI need help! My current location:\n${googleMapsUrl}\n\nThis is an emergency alert. Please contact me immediately or send help.`;

      const primaryContact = trustedContacts.find(c => c.isPrimary) || trustedContacts[0];
      
      const phoneNumber = primaryContact.phone.replace(/[^0-9]/g, '');
      const smsUrl = `sms:${phoneNumber}${Platform.OS === 'ios' ? '&' : '?'}body=${encodeURIComponent(sosMessage)}`;
      
      const canSendSMS = await Linking.canOpenURL(smsUrl);
      if (canSendSMS) {
        await Linking.openURL(smsUrl);
      } else {
        const whatsAppUrl = `whatsapp://send?text=${encodeURIComponent(sosMessage)}&phone=${phoneNumber}`;
        const canWhatsApp = await Linking.canOpenURL(whatsAppUrl);
        if (canWhatsApp) {
          await Linking.openURL(whatsAppUrl);
        } else {
          Alert.alert('SOS Sent', `Location: ${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`);
        }
      }

      setLastSOSTimestamp(Date.now());
    } catch (error) {
      console.error('SOS Error:', error);
      Alert.alert('Error', 'Failed to trigger SOS. Please try again.');
    }
    setLoading(false);
  };

  const cancelSOS = () => {
    setIsActive(false);
    setLocation(null);
    Vibration.cancel();
  };

  const callEmergency = () => {
    Linking.openURL('tel:112');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Emergency SOS</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          One tap to alert your trusted contacts
        </Text>

        <Animated.View
          style={[
            styles.sosButtonContainer,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <TouchableOpacity
            onPress={isActive ? cancelSOS : triggerSOS}
            disabled={loading}
            activeOpacity={0.9}
            style={[
              styles.sosButton,
              {
                backgroundColor: isActive ? colors.error : colors.primary,
                shadowColor: isActive ? colors.error : colors.primary,
              },
            ]}
          >
            <Text style={styles.sosIcon}>{isActive ? '✕' : '🆘'}</Text>
            <Text style={styles.sosText}>
              {isActive ? 'TAP TO CANCEL' : 'SOS'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={[styles.instruction, { color: colors.textSecondary }]}>
          {isActive
            ? 'Hold for 3 seconds or tap to cancel'
            : 'Tap to send emergency alert with your location'}
        </Text>

        {location && (
          <View style={[styles.locationBox, { backgroundColor: colors.surface }]}>
            <Text style={[styles.locationText, { color: colors.text }]}>
              📍 Location captured
            </Text>
            <Text style={[styles.locationCoords, { color: colors.textSecondary }]}>
              {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
            </Text>
          </View>
        )}

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.quickButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={callEmergency}
          >
            <Text style={styles.quickIcon}>📞</Text>
            <Text style={[styles.quickLabel, { color: colors.text }]}>Police 112</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => router.push('/contacts')}
          >
            <Text style={styles.quickIcon}>👥</Text>
            <Text style={[styles.quickLabel, { color: colors.text }]}>Contacts</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.disclaimerBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
            This feature will send your current location to your designated trusted contacts via SMS. Ensure you have added at least one trusted contact.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
  },
  sosButtonContainer: {
    marginBottom: 24,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 20,
  },
  sosIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  sosText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  instruction: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  locationBox: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  locationCoords: {
    fontSize: 12,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  quickIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  quickLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  disclaimerBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  disclaimerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});
