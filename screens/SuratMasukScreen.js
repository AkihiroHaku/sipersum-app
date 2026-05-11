import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import SearchBar from '../components/SearchBar';
import SuratCard from '../components/SuratCard';
import { deleteSuratMasuk, fetchSuratMasuk } from '../services/supabase';

export default function SuratMasukScreen({ navigation }) {
  const [suratList, setSuratList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadSuratMasuk = useCallback(async (showInitialLoader = false) => {
    try {
      if (showInitialLoader) {
        setLoading(true);
      }
      const data = await fetchSuratMasuk();
      setSuratList(data);
    } catch (error) {
      Alert.alert('Gagal memuat surat', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadSuratMasuk(true);
  }, [loadSuratMasuk]);

  useFocusEffect(
    useCallback(() => {
      loadSuratMasuk();
    }, [loadSuratMasuk]),
  );

  const filteredSurat = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return suratList;
    }

    return suratList.filter((surat) =>
      [surat.nomor_surat, surat.pengirim, surat.perihal, surat.status]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [searchQuery, suratList]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadSuratMasuk();
  };

  const handleDelete = (surat) => {
    Alert.alert(
      'Hapus surat?',
      `Surat ${surat.nomor_surat || 'ini'} akan dihapus permanen.`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteSuratMasuk(surat.id);
              setSuratList((currentList) => currentList.filter((item) => item.id !== surat.id));
            } catch (error) {
              Alert.alert('Gagal menghapus surat', error.message);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Total Surat</Text>
          <Text style={styles.summaryValue}>{suratList.length}</Text>
        </View>

        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

        {loading ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.centerText}>Memuat data surat...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredSurat}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SuratCard
                surat={item}
                onEdit={() => navigation.navigate('TambahSurat', { surat: item })}
                onDelete={() => handleDelete(item)}
              />
            )}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#2563EB" />
            }
            ListEmptyComponent={
              <View style={styles.centerState}>
                <Text style={styles.emptyTitle}>Belum ada surat</Text>
                <Text style={styles.centerText}>Tambahkan surat masuk pertama Anda.</Text>
              </View>
            }
          />
        )}
      </View>

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('TambahSurat')}
        accessibilityLabel="Tambah surat masuk">
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F7FA',
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  summary: {
    backgroundColor: '#111827',
    borderRadius: 8,
    marginBottom: 14,
    padding: 16,
  },
  summaryLabel: {
    color: '#D1D5DB',
    fontSize: 13,
    fontWeight: '600',
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 110,
  },
  centerState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  centerText: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  emptyTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
  },
  fab: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 28,
    bottom: 28,
    elevation: 6,
    height: 56,
    justifyContent: 'center',
    position: 'absolute',
    right: 22,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    width: 56,
  },
});
