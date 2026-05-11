import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createSuratMasuk, updateSuratMasuk } from '../services/supabase';

const FIELD_CONFIG = [
  { key: 'nomor_agenda', label: 'Nomor Agenda', required: true },
  { key: 'nomor_surat', label: 'Nomor Surat', required: true },
  { key: 'tanggal_surat', label: 'Tanggal Surat', placeholder: 'YYYY-MM-DD', required: true },
  { key: 'tanggal_diterima', label: 'Tanggal Diterima', placeholder: 'YYYY-MM-DD', required: true },
  { key: 'pengirim', label: 'Pengirim', required: true },
  { key: 'instansi_pengirim', label: 'Instansi Pengirim' },
  { key: 'perihal', label: 'Perihal', multiline: true, required: true },
  { key: 'kategori', label: 'Kategori' },
  { key: 'file_url', label: 'URL File' },
];

const PRIORITAS_OPTIONS = ['rendah', 'normal', 'tinggi'];
const STATUS_OPTIONS = ['baru', 'proses', 'selesai'];

const INITIAL_FORM = {
  nomor_agenda: '',
  nomor_surat: '',
  tanggal_surat: '',
  tanggal_diterima: '',
  pengirim: '',
  instansi_pengirim: '',
  perihal: '',
  kategori: '',
  prioritas: 'normal',
  status: 'baru',
  file_url: '',
};

export default function TambahSuratScreen({ navigation, route }) {
  const editingSurat = route.params?.surat;
  const [form, setForm] = useState(() => ({ ...INITIAL_FORM, ...(editingSurat || {}) }));
  const [saving, setSaving] = useState(false);

  const isEditing = useMemo(() => Boolean(editingSurat?.id), [editingSurat]);

  const updateField = (key, value) => {
    setForm((currentForm) => ({ ...currentForm, [key]: value }));
  };

  const validateForm = () => {
    const missingField = FIELD_CONFIG.find(
      (field) => field.required && !String(form[field.key] || '').trim(),
    );

    if (missingField) {
      Alert.alert('Form belum lengkap', `${missingField.label} wajib diisi.`);
      return false;
    }

    return true;
  };

  const buildPayload = () => ({
    nomor_agenda: form.nomor_agenda.trim(),
    nomor_surat: form.nomor_surat.trim(),
    tanggal_surat: form.tanggal_surat.trim(),
    tanggal_diterima: form.tanggal_diterima.trim(),
    pengirim: form.pengirim.trim(),
    instansi_pengirim: form.instansi_pengirim.trim(),
    perihal: form.perihal.trim(),
    kategori: form.kategori.trim(),
    prioritas: form.prioritas,
    status: form.status,
    file_url: form.file_url.trim(),
  });

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      const payload = buildPayload();
      if (isEditing) {
        await updateSuratMasuk(editingSurat.id, payload);
      } else {
        await createSuratMasuk(payload);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Gagal menyimpan surat', error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.formSection}>
            {FIELD_CONFIG.map((field) => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.label}>
                  {field.label}
                  {field.required ? <Text style={styles.required}> *</Text> : null}
                </Text>
                <TextInput
                  value={String(form[field.key] || '')}
                  onChangeText={(value) => updateField(field.key, value)}
                  placeholder={field.placeholder || field.label}
                  placeholderTextColor="#9CA3AF"
                  multiline={field.multiline}
                  style={[styles.input, field.multiline && styles.textArea]}
                />
              </View>
            ))}

            <OptionGroup
              label="Prioritas"
              options={PRIORITAS_OPTIONS}
              value={form.prioritas}
              onChange={(value) => updateField('prioritas', value)}
            />

            <OptionGroup
              label="Status"
              options={STATUS_OPTIONS}
              value={form.status}
              onChange={(value) => updateField('status', value)}
            />
          </View>

          <Pressable disabled={saving} style={[styles.submitButton, saving && styles.disabled]} onPress={handleSubmit}>
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitText}>{isEditing ? 'Simpan Perubahan' : 'Tambah Surat'}</Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function OptionGroup({ label, options, value, onChange }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.options}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <Pressable
              key={option}
              onPress={() => onChange(option)}
              style={[styles.option, selected && styles.selectedOption]}>
              <Text style={[styles.optionText, selected && styles.selectedOptionText]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F7FA',
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 34,
  },
  formSection: {
    gap: 14,
  },
  fieldGroup: {
    gap: 7,
  },
  label: {
    color: '#374151',
    fontSize: 13,
    fontWeight: '700',
  },
  required: {
    color: '#DC2626',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 8,
    borderWidth: 1,
    color: '#111827',
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D5DB',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  selectedOption: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  optionText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 22,
    minHeight: 52,
  },
  disabled: {
    opacity: 0.7,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
