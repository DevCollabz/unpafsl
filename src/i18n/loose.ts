/**
 * next-intl's typed `t()` only accepts literal keys. Field labels, option
 * labels and other data-driven text build keys at runtime, so this wrapper
 * accepts any string. Use it only for data-driven lookups; prefer typed keys.
 */
type Values = Record<string, string | number | Date>;

export interface LooseTranslator {
  (key: string, values?: Values): string;
  has(key: string): boolean;
  /** Returns a string array stored in the messages (e.g. bullet lists). */
  list(key: string): string[];
}

export function loose(t: unknown): LooseTranslator {
  const tr = t as ((key: string, values?: Values) => string) & {
    has: (key: string) => boolean;
    raw: (key: string) => unknown;
  };
  const fn = ((key: string, values?: Values) => tr(key, values)) as LooseTranslator;
  fn.has = (key) => tr.has(key);
  fn.list = (key) => {
    const v = tr.raw(key);
    return Array.isArray(v) ? v.map(String) : [];
  };
  return fn;
}
