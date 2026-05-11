import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const STATUS_STYLES = {
  baru: { background: '#DBEAFE', text: '#1D4ED8' },
  proses: { background: '#FEF3C7', text: '#B45309' },
  selesai: { background: '#DCFCE7', text: '#15803D' },
};

export default function StatusBadge({ status }) {
  const normalizedStatus = (status || 'baru').toLowerCase();
  const colors = STATUS_STYLES[normalizedStatus] || STATUS_STYLES.baru;

  return (
    <View style={[styles.badge, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>{normalizedStatus}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});
