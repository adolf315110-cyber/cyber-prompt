import { en } from './en'
import { HTML_LANG, LANG_STORAGE_KEY, PAGE_TITLE } from './types'
import type { Lang, UiStrings } from './types'
import { zh } from './zh'

export type { Lang, UiStrings }
export { HTML_LANG, LANG_STORAGE_KEY, PAGE_TITLE }

export const UI: Record<Lang, UiStrings> = { zh, en }

/** 浏览器语言 → 默认界面语言：中文环境用中文，其余用英文 */
export function detectLang(navLang?: string): Lang {
  return navLang && navLang.trim().toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export interface LangStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

function safeStorage(): LangStorage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}

/** 读取语言偏好：已保存的选择优先，否则按浏览器语言检测 */
export function loadLang(storage: LangStorage | null = safeStorage(), navLang?: string): Lang {
  const fallback = detectLang(navLang ?? (typeof navigator !== 'undefined' ? navigator.language : undefined))
  if (!storage) return fallback
  try {
    const saved = storage.getItem(LANG_STORAGE_KEY)
    return saved === 'zh' || saved === 'en' ? saved : fallback
  } catch {
    return fallback
  }
}

/** 保存语言偏好；隐私模式/配额异常时静默降级 */
export function saveLang(lang: Lang, storage: LangStorage | null = safeStorage()): void {
  if (!storage) return
  try {
    storage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* 静默降级 */
  }
}
