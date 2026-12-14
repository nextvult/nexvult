import { LANGS, type Lang } from '@/data/content';

/** Maps the optional catch-all param to a language: [] / undefined -> 'uz', ['ru'] -> 'ru'. null = unknown. */
export function resolveLang(param: string[] | undefined): Lang | null {
  if (!param || param.length === 0) return 'uz';
  if (param.length === 1 && param[0] !== 'uz' && LANGS.includes(param[0] as Lang)) return param[0] as Lang;
  return null;
}
