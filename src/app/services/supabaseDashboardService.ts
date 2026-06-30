import { createClient } from '@supabase/supabase-js';
import type { DashboardMetric } from '../data/dashboardSeed';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export async function getDashboardMetricsFromSupabase(): Promise<DashboardMetric[] | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.from('dashboard_metrics').select('*').order('id');

  if (error) {
    throw new Error(error.message);
  }

  return (data as DashboardMetric[]) ?? null;
}

export async function saveDashboardMetricsToSupabase(metrics: DashboardMetric[]): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase não configurado.');
  }

  const { error } = await supabase.from('dashboard_metrics').upsert(metrics, { onConflict: 'id' });

  if (error) {
    throw new Error(error.message);
  }
}
