import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAppStore, TrustedContact } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function ContactsScreen() {
  const { colors } = useTheme();
  const { trustedContacts, addTrustedContact, removeTrustedContact, updateTrustedContact } = useAppStore();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingContact, setEditingContact] = useState<TrustedContact | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');

  const openAddModal = () => {
    setEditingContact(null);
    setName('');
    setPhone('');
    setRelationship('');
    setModalVisible(true);
  };

  const openEditModal = (contact: TrustedContact) => {
    setEditingContact(contact);
    setName(contact.name);
    setPhone(contact.phone);
    setRelationship(contact.relationship);
    setModalVisible(true);
  };

  const saveContact = () => {
    if (!name.trim() || !phone.trim() || !relationship.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newContact: TrustedContact = {
      id: editingContact?.id || Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      relationship: relationship.trim(),
      isPrimary: editingContact?.isPrimary || trustedContacts.length === 0,
    };

    if (editingContact) {
      updateTrustedContact(editingContact.id, newContact);
    } else {
      addTrustedContact(newContact);
    }
    setModalVisible(false);
  };

  const deleteContact = (id: string) => {
    Alert.alert(
      'Delete Contact',
      'Are you sure you want to remove this contact?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => removeTrustedContact(id) },
      ]
    );
  };

  const setPrimary = (id: string) => {
    trustedContacts.forEach(c => updateTrustedContact(c.id, { isPrimary: c.id === id }));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {trustedContacts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>👥</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Trusted Contacts</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Add people you trust who will be contacted in case of emergency.
            </Text>
            <Button title="Add Contact" onPress={openAddModal} />
          </View>
        ) : (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Your Trusted Contacts ({trustedContacts.length})
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
              These contacts will be notified when you trigger SOS
            </Text>

            {trustedContacts.map((contact) => (
              <Card key={contact.id} style={styles.contactCard}>
                <View style={styles.contactHeader}>
                  <View>
                    <View style={styles.nameRow}>
                      <Text style={[styles.contactName, { color: colors.text }]}>
                        {contact.name}
                      </Text>
                      {contact.isPrimary && (
                        <View style={[styles.primaryBadge, { backgroundColor: colors.primary }]}>
                          <Text style={styles.primaryText}>Primary</Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.contactPhone, { color: colors.textSecondary }]}>
                      {contact.phone}
                    </Text>
                    <Text style={[styles.contactRelation, { color: colors.textSecondary }]}>
                      {contact.relationship}
                    </Text>
                  </View>
                </View>
                <View style={styles.contactActions}>
                  <TouchableOpacity onPress={() => openEditModal(contact)}>
                    <Text style={[styles.actionText, { color: colors.primary }]}>Edit</Text>
                  </TouchableOpacity>
                  {!contact.isPrimary && (
                    <TouchableOpacity onPress={() => setPrimary(contact.id)}>
                      <Text style={[styles.actionText, { color: colors.primary }]}>Set Primary</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity onPress={() => deleteContact(contact.id)}>
                    <Text style={[styles.actionText, { color: colors.error }]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}

            <Button title="Add Another Contact" onPress={openAddModal} variant="outline" />
          </>
        )}

        <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.infoTitle, { color: colors.text }]}>💡 Tips</Text>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            • Add people you trust completely{'\n'}
            • At least one should live nearby{'\n'}
            • Keep contact info updated{'\n'}
            • The primary contact gets first notification
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {editingContact ? 'Edit Contact' : 'Add Contact'}
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={[styles.modalClose, { color: colors.primary }]}>Cancel</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <Input
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Contact name"
            />
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 9876543210"
              keyboardType="phone-pad"
            />
            <Input
              label="Relationship"
              value={relationship}
              onChangeText={setRelationship}
              placeholder="e.g., Mother, Friend, Sister"
            />
            <Button title="Save Contact" onPress={saveContact} />
          </ScrollView>
        </View>
      </Modal>
    </View>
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  contactCard: {
    marginBottom: 12,
  },
  contactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '600',
  },
  primaryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  contactPhone: {
    fontSize: 14,
    marginTop: 4,
  },
  contactRelation: {
    fontSize: 12,
    marginTop: 2,
  },
  contactActions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(128,128,128,0.2)',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  infoBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 22,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(128,128,128,0.2)',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  modalClose: {
    fontSize: 16,
  },
  modalContent: {
    padding: 16,
  },
});
