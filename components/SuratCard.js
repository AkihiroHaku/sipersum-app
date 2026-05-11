import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import StatusBadge from './StatusBadge';

export default function SuratCard({ surat, onEdit, onDelete }) {
  return (
    <Pressable style={styles.card} onPress={onEdit}>
      <View style={styles.header}>
        <View style={styles.titleGroup}>
          <Text style={styles.nomorSurat} numberOfLines={1}>
            {surat.nomor_surat || 'Tanpa nomor surat'}
          </Text>
          <Text style={styles.pengirim} numberOfLines={1}>
            {surat.pengirim || '-'}
          </Text>
        </View>
        <StatusBadge status={surat.status} />
      </View>

      <Text style={styles.perihal} numberOfLines={2}>
        {surat.perihal || 'Tidak ada perihal'}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.meta} numberOfLines={1}>
          {surat.instansi_pengirim || 'Instansi tidak diisi'}
        </Text>
        <View style={styles.actions}>
          <Pressable onPress={onEdit} style={styles.iconButton} hitSlop={8}>
            <Ionicons name="create-outline" size={19} color="#2563EB" />
          </Pressable>
          <Pressable onPress={onDelete} style={styles.iconButton} hitSlop={8}>
            <Ionicons name="trash-outline" size={19} color="#DC2626" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  titleGroup: {
    flex: 1,
  },
  nomorSurat: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
  pengirim: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 3,
  },
  perihal: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  footer: {
    alignItems: 'center',
    borderTopColor: '#F3F4F6',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 10,
  },
  meta: {
    color: '#6B7280',
    flex: 1,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  iconButton: {
    alignItems: 'center',
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
});
