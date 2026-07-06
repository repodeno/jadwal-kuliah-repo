import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { mataKuliahList } from '../data/data';

// ============================================================
// HALAMAN A - Ringkasan Mata Kuliah
// Menggunakan .map() pada array statis (bukan FlatList/SectionList)
// ============================================================
export default function RingkasanMatkulScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal Kuliah</Text>
      <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {/* --- .map() digunakan di sini, key unik = item.id --- */}
        {mataKuliahList.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.matkulNama}>{item.nama}</Text>
            <Text style={styles.matkulDetail}>
              {item.kode} · {item.sks} SKS · {item.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingTop: 16,
  },
  pageTitle: {
    fontSize: 14,
    color: '#8A8F98',
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1D29',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  matkulNama: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1D29',
    marginBottom: 4,
  },
  matkulDetail: {
    fontSize: 13,
    color: '#6B7280',
  },
});
