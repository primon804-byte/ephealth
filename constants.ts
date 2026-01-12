
import { Domain, RPGStats } from './types';

export const DOMAIN_COLORS: Record<Domain, string> = {
  [Domain.TRAINING]: 'rose-500',
  [Domain.NUTRITION]: 'emerald-500',
  [Domain.SLEEP]: 'indigo-500',
  [Domain.HYDRATION]: 'cyan-400',
  [Domain.PSYCHOLOGY]: 'purple-500',
};

export const DOMAIN_ICONS: Record<Domain, string> = {
  [Domain.TRAINING]: 'fa-bolt',
  [Domain.NUTRITION]: 'fa-leaf',
  [Domain.SLEEP]: 'fa-moon',
  [Domain.HYDRATION]: 'fa-droplet',
  [Domain.PSYCHOLOGY]: 'fa-brain',
};

export const INITIAL_STATS: RPGStats = {
  energy: 0,
  nutrition: 0,
  vitality: 0,
  hydration: 0,
  mental: 0,
};

export const STAT_MAPPING: Record<keyof RPGStats, Domain> = {
  energy: Domain.SLEEP,
  nutrition: Domain.NUTRITION,
  vitality: Domain.TRAINING,
  hydration: Domain.HYDRATION,
  mental: Domain.PSYCHOLOGY,
};

export const VALID_TEST_CODE = "EPHEALTH";
