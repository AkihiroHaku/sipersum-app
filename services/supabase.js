import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase belum dikonfigurasi. Isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_ANON_KEY di file .env.',
  );
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

const TABLE_NAME = 'surat_masuk';

// Mengambil daftar surat terbaru dari Supabase.
export async function fetchSuratMasuk() {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}

// Menyimpan data surat masuk baru.
export async function createSuratMasuk(payload) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

// Memperbarui surat masuk berdasarkan id.
export async function updateSuratMasuk(id, payload) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

// Menghapus surat masuk berdasarkan id.
export async function deleteSuratMasuk(id) {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);

  if (error) {
    throw error;
  }

  return true;
}
