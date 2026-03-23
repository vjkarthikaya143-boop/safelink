import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { Card } from '@/components/ui/Card';

interface Resource {
  id: string;
  name: string;
  description: string;
  category: string;
  phone?: string;
  website?: string;
  address?: string;
  is24x7: boolean;
  city?: string;
}

const RESOURCES: Resource[] = [
  {
    id: '1',
    name: 'National Emergency Response Centre',
    description: '24/7 emergency helpline for women and children',
    category: 'Emergency',
    phone: '112',
    is24x7: true,
  },
  {
    id: '2',
    name: 'Women Helpline',
    description: 'National helpline for women in distress',
    category: 'Emergency',
    phone: '1091',
    is24x7: true,
  },
  {
    id: '3',
    name: 'Nirbhaya Helpline',
    description: 'Emergency response and support for women',
    category: 'Emergency',
    phone: '1800-102-4567',
    is24x7: true,
  },
  {
    id: '4',
    name: 'All India Institute of Medical Sciences',
    description: 'Leading medical institution with emergency services',
    category: 'Medical',
    phone: '+91-11-26588500',
    website: 'https://www.aiims.edu',
    address: 'Ansari Nagar, New Delhi',
    is24x7: true,
    city: 'New Delhi',
  },
  {
    id: '5',
    name: 'Saheli - Women Resource Centre',
    description: 'NGO providing support and counseling for women',
    category: 'NGO',
    phone: '+91-11-26524061',
    address: 'New Delhi',
    is24x7: false,
    city: 'New Delhi',
  },
  {
    id: '6',
    name: 'Majlis Legal Centre',
    description: 'Legal aid and support for women',
    category: 'Legal',
    phone: '+91-22-26672345',
    website: 'https://majlis.org',
    address: 'Mumbai',
    is24x7: false,
    city: 'Mumbai',
  },
  {
    id: '7',
    name: 'Police Station (Women Cell)',
    description: 'Women police station for complaints and support',
    category: 'Police',
    phone: '109',
    is24x7: true,
    city: 'All India',
  },
  {
    id: '8',
    name: 'Legal Aid Services',
    description: 'Free legal assistance for women',
    category: 'Legal',
    phone: '15100',
    is24x7: true,
  },
];

const CATEGORIES = ['All', 'Emergency', 'Medical', 'NGO', 'Legal', 'Police'];

export default function ResourcesScreen() {
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredResources = RESOURCES.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      (r.city && r.city.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory =
      selectedCategory === 'All' || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const callNumber = (phone: string) => {
    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    Linking.openURL(`tel:${cleanPhone}`);
  };

  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          placeholder="Search resources..."
          placeholderTextColor={colors.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCategory(cat)}
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === cat ? colors.primary : colors.surface,
                borderColor:
                  selectedCategory === cat ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: selectedCategory === cat ? '#FFFFFF' : colors.text,
                },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.content}>
        {filteredResources.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No resources found
            </Text>
          </View>
        ) : (
          filteredResources.map((resource) => (
            <Card key={resource.id} style={styles.resourceCard}>
              <View style={styles.resourceHeader}>
                <View style={styles.resourceTitleRow}>
                  <Text style={[styles.resourceName, { color: colors.text }]}>
                    {resource.name}
                  </Text>
                  {resource.is24x7 && (
                    <View style={[styles.statusBadge, { backgroundColor: colors.success }]}>
                      <Text style={styles.statusText}>24/7</Text>
                    </View>
                  )}
                </View>
                <View style={[styles.categoryBadge, { backgroundColor: colors.primary + '20' }]}>
                  <Text style={[styles.categoryBadgeText, { color: colors.primary }]}>
                    {resource.category}
                  </Text>
                </View>
              </View>

              <Text style={[styles.resourceDesc, { color: colors.textSecondary }]}>
                {resource.description}
              </Text>

              {resource.address && (
                <Text style={[styles.resourceAddress, { color: colors.textSecondary }]}>
                  📍 {resource.address}
                  {resource.city && `, ${resource.city}`}
                </Text>
              )}

              <View style={styles.resourceActions}>
                {resource.phone && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.primary }]}
                    onPress={() => callNumber(resource.phone!)}
                  >
                    <Text style={styles.actionButtonText}>📞 Call</Text>
                  </TouchableOpacity>
                )}
                {resource.website && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}
                    onPress={() => openWebsite(resource.website!)}
                  >
                    <Text style={[styles.actionButtonTextSecondary, { color: colors.text }]}>🌐 Website</Text>
                  </TouchableOpacity>
                )}
              </View>
            </Card>
          ))
        )}

        <View style={[styles.disclaimerBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
            These resources are provided for informational purposes. Please verify information independently. In case of immediate danger, contact emergency services.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  categories: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  resourceCard: {
    marginBottom: 12,
  },
  resourceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  resourceTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  resourceName: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  resourceDesc: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  resourceAddress: {
    fontSize: 13,
    marginBottom: 12,
  },
  resourceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButtonTextSecondary: {
    fontSize: 14,
    fontWeight: '500',
  },
  disclaimerBox: {
    marginTop: 24,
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
