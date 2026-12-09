import type { Category, Mode } from '../../types'
import type { CardIssue } from '../cardUtils'

/** 界面语言：UI 文案与卡片内容随此切换；en 的卡片内容走内置英译层（src/data/preset/en） */
export type Lang = 'zh' | 'en'

export const LANG_STORAGE_KEY = 'prompt-blocks:lang'

export const HTML_LANG: Record<Lang, string> = { zh: 'zh-CN', en: 'en' }
export const PAGE_TITLE: Record<Lang, string> = { zh: '提示词方块', en: 'Prompt Blocks' }

/** 全部 UI 文案；两种语言必须同构（由 src/lib/i18n.test.ts 校验） */
export interface UiStrings {
  appTitle: string
  appSubtitle: string
  library: string
  searchPlaceholder: string
  noMatches: string
  cardCount: (n: number) => string
  filteredCount: (shown: number, total: number) => string
  clickToInsert: string
  varsBadge: string
  modeLabels: Record<Mode, string>
  categoryLabels: Record<Category, string>
  inserted: (title: string) => string
  copied: string
  copyFailed: string
  composerTitle: string
  composerEmpty: string
  baseSentence: string
  baseSentencePlaceholder: string
  slotTitles: Record<Mode, string>
  slotCount: (n: number) => string
  slotEmpty: Record<Mode, string>
  cardDeleted: string
  enable: string
  disable: string
  moveUp: string
  moveDown: string
  remove: string
  unresolvedHint: string
  previewTitle: string
  unfilledVars: string
  manualSyncOff: string
  manualPlaceholder: string
  previewEmpty: string
  copy: string
  sync: string
  manualEdit: string
  /* 配方条 */
  recipesLabel: string
  saveRecipe: string
  recipeNamePlaceholder: string
  recipeNameRequired: string
  recipeSaved: (name: string) => string
  recipeRestored: (name: string) => string
  recipeDeleted: (name: string) => string
  recipeRenamed: string
  noRecipes: string
  restoreRecipe: string
  renameRecipe: string
  deleteRecipe: string
  confirmRestoreRecipe: string
  confirmDeleteRecipe: (name: string) => string
  recipeMissingCards: (n: number) => string
  /* 卡库分栏 */
  presetTab: string
  myCardsTab: string
  newCard: string
  copyToCustom: string
  editCard: string
  deleteCard: string
  noUserCards: string
  /* 卡片编辑器 */
  editorNewTitle: string
  editorEditTitle: string
  fieldTitle: string
  fieldCategory: string
  fieldMode: string
  fieldText: string
  fieldTags: string
  fieldVars: string
  varDefault: string
  save: string
  cancel: string
  close: string
  cardSaved: string
  cardDeletedToast: string
  cardCopiedToCustom: string
  confirmDeleteCard: string
  formErrors: Record<CardIssue, string>
  /* 数据管理 */
  dataMenu: string
  dataTitle: string
  exportData: string
  importData: string
  clearData: string
  exported: (file: string) => string
  imported: (cards: number, recipes: number) => string
  importFailed: string
  importInvalidEntries: (n: number) => string

  importConfirm: (cards: number, recipes: number) => string
  importConfirmCompose: string
  importConfirmNoCompose: string
  importSkipped: (cards: number, recipes: number) => string
  storageFailed: string
  storageRecovered: string
  confirmClear: string
  cleared: string
  /* 通用弹窗 */
  confirmOk: string
  confirmCancel: string
  /* 错误兜底界面 */
  errorTitle: string
  errorBody: string
  errorReload: string
  errorDetails: string
  errorReset: string
}
