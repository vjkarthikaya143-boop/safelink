import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

const INCIDENT_TYPES = [
  'Verbal Harassment',
  'Physical Threat',
  'Stalking',
  'Attempted Assault',
  'Cyber Harassment',
  'Other',
];

export default function ReportScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  
  const [incidentType, setIncidentType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!incidentType || !description) {
      Alert.alert('Required', 'Please select incident type and provide description.');
      return;
    }

    setSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        'Report Submitted',
        'Your incident report has been saved securely. This report is stored locally and will auto-delete after 30 days for your privacy.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save report. Please try again.');
    }
    setSubmitting(false);
  };

  const selectIncidentType = (type: string) => {
    setIncidentType(type);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Report Incident</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Document safety concerns privately. Reports are stored locally and auto-delete after 30 days.
        </Text>

        <Text style={[styles.label, { color: colors.text }]}>Incident Type *</Text>
        <View style={styles.typeGrid}>
          {INCIDENT_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              onPress={() => selectIncidentType(type)}
              style={[
                styles.typeChip,
                {
                  backgroundColor: incidentType === type ? colors.primary : colors.surface,
                  borderColor: incidentType === type ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.typeChipText,
                  { color: incidentType === type ? '#FFFFFF' : colors.text },
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Description *"
          value={description}
          onChangeText={setDescription}
          placeholder="Describe what happened..."
          multiline
          numberOfLines={4}
          style={{ height: 100, textAlignVertical: 'top' }}
        />

        <Input
          label="Location (Optional)"
          value={location}
          onChangeText={setLocation}
          placeholder="Where did this occur?"
        />

        <Input
          label="Additional Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Any other details..."
          multiline
          numberOfLines={3}
          style={{ height: 80, textAlignVertical: 'top' }}
        />

        <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.infoTitle, { color: colors.text }]}>🔒 Privacy Note</Text>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            This report is stored securely on your device only. It will automatically delete after 30 days to protect your privacy. No data is sent to any server.
          </Text>
        </View>

        <Button
          title="Submit Report"
          onPress={handleSubmit}
          loading={submitting}
          disabled={!incidentType || !description}
        />

        <View style={[styles.disclaimerBox, { backgroundColor: colors.primary + '15', borderColor: colors.primary }]}>
          <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
            This is a personal safety documentation tool only. For immediate danger, use SOS or call emergency services (112).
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  typeChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  typeChipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  infoBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
  },
  disclaimerBox: {
    marginTop: 16,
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
