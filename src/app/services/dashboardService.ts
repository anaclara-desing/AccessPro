import { dashboardSeed, type DashboardMetric } from '../data/dashboardSeed';
import { getDashboardMetricsFromSupabase, saveDashboardMetricsToSupabase } from './supabaseDashboardService';

const API_BASE_URL = 'http://localhost:3001/api/dashboard';

export async function getDashboardMetrics(): Promise<DashboardMetric[]> {
  try {
    const supabaseMetrics = await getDashboardMetricsFromSupabase();
    if (supabaseMetrics && supabaseMetrics.length > 0) {
      return supabaseMetrics;
    }
  } catch (error) {
    console.warn('Supabase indisponível, tentando API local.', error);
  }

  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch dashboard metrics: ${response.status}`);
    }

    return (await response.json()) as DashboardMetric[];
  } catch (error) {
    console.warn('Falling back to local dashboard seed due to backend unavailable.', error);
    return dashboardSeed;
  }
}

export async function saveDashboardMetrics(metrics: DashboardMetric[]): Promise<void> {
  try {
    await saveDashboardMetricsToSupabase(metrics);
    return;
  } catch (error) {
    console.warn('Não foi possível salvar no Supabase, usando API local.', error);
  }

  const response = await fetch(API_BASE_URL, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(metrics),
  });

  if (!response.ok) {
    throw new Error(`Failed to save dashboard metrics: ${response.status}`);
  }
}
