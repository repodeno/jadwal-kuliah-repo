import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalMingguan } from '../data/data';

// ============================================================
// HALAMAN C - Jadwal per Hari
// Menggunakan SectionList, dikelompokkan per hari.
// Header seksi (nama hari) memiliki gaya berbeda dari item biasa.
// ============================================================

function renderItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.matkulNama}>{item.matkul}</Text>
      <Text style={styles.detail}>
        {item.ruang} · {item.jam}
      </Text>
    </View>
  );
}

function renderSectionHeader({ section: { title } }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );
}

export default function JadwalMingguanScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal Mingguan</Text>
      <Text style={styles.sectionLabel}>Jadwal Kuliah Mingguan</Text>

      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={false}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        contentContainerStyle={styles.listContent}
      />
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  // Header seksi dibuat jelas beda: background solid + huruf besar + bold
  sectionHeader: {
    backgroundColor: '#E7E9F5',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 12,
    marginBottom: 8,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3B3F8C',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
  },
  matkulNama: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1D29',
    marginBottom: 4,
  },
  detail: {
    fontSize: 12,
    color: '#6B7280',
  },
});
