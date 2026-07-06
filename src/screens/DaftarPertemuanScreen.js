import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { pertemuanList } from '../data/data';

// ============================================================
// HALAMAN B - Daftar Pertemuan
// Menggunakan FlatList dengan 4 props wajib:
// keyExtractor, ItemSeparatorComponent, ListHeaderComponent, ListEmptyComponent
// ============================================================

function renderItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.matkulNama}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.detail}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

function ListHeader() {
  return (
    <View style={styles.headerBox}>
      <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      <Text style={styles.headerSubtitle}>
        Total {pertemuanList.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

export default function DaftarPertemuanScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={pertemuanList}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  headerBox: {
    paddingVertical: 14,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1D29',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8A8F98',
    marginTop: 2,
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
  separator: {
    height: 10,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: '#8A8F98',
  },
});
