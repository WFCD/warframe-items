import type { Blueprint } from '../../types/shared';

/**
 * Read a numeric blueprint cost. Missing rows and non-numeric values stay unset.
 * @param blueprints wiki blueprint map keyed by item name
 * @param name item name
 * @param field blueprint cost field
 * @returns numeric cost, when present
 */
export default (
  blueprints: Record<string, unknown>,
  name: string,
  field: 'MarketCost' | 'BPCost' | 'BPStanding'
): number | undefined => {
  const entry = blueprints[name];
  if (!entry || typeof entry !== 'object') return undefined;
  const value = (entry as Blueprint)[field];
  return typeof value === 'number' ? value : undefined;
};
