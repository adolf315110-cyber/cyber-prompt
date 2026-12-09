import type { CardI18n } from '../../../types'

/**
 * 通用 · 英文英译层（20 张）
 * - 键 = 原卡片 id；vars 的键 = 原(中)文变量名，值为英文变量名与默认值
 * - 约束（由 src/data/preset/presetCardsEn.test.ts 校验）：title ≤ 64 字符、text ≤ 480 字符、tags 2-4、标题与文本唯一
 */
export const GENERAL_EN: Record<string, CardI18n> = {
  'builtin:general-01': {
    title: 'Restate before answering',
    text: 'Restate before you start: in at most 5 sentences write the goal, hard constraints, the done condition and what is explicitly out of scope. If any sentence conflicts with my wording, stop and ask; do not start while we disagree',
    tags: ['restate', 'alignment'],
  },
  'builtin:general-02': {
    title: 'Mark uncertainty',
    text: 'and label each conclusion with confidence (high/medium/low) and the kind of ground (code location, document clause, or guess). Delete any API, number or citation with no source; do not pad with "usually" or "in general"',
    tags: ['uncertainty', 'anti-hallucination'],
  },
  'builtin:general-03': {
    title: 'Ask when information is missing',
    text: 'When information is missing, ask first: at most 3 questions that would change the plan, each with the default assumption you will use meanwhile. A long answer before those questions is unfinished',
    tags: ['clarification', 'questions'],
  },
  'builtin:general-04': {
    title: 'Step-by-step reasoning',
    text: 'Write the analysis steps first: at most 6 steps, the evidence each step checks, and how the conclusion changes if that step fails — then give the final conclusion',
    tags: ['reasoning', 'assumptions'],
  },
  'builtin:general-05': {
    title: 'Define success criteria',
    text: 'Confirm the success criteria and the abandon criteria with me first: what counts as done, what counts as extra, and what is out of scope; then name the stop conditions (which evidence is missing, how many failed attempts, or a conflict with a constraint) and stop instead of guessing further',
    tags: ['success criteria', 'scope'],
  },
  'builtin:general-06': {
    title: 'List counterexamples',
    text: 'and list counterexamples and edge cases: what would overturn the current conclusion, which inputs fail most easily; counterexamples must cover tool false-positive modes: soft 404s, forged banners, CPE fuzzy matches, TENTATIVE confidence, and a VEX not_affected vendor claim — none of these hits is a fact',
    tags: ['counterexamples', 'boundaries', 'false positive'],
  },
  'builtin:general-07': {
    title: 'Decompose the problem',
    text: 'Decompose the task: first list independent subproblems, each with a done condition, then do them one by one. End each item in 3 sentences: result, evidence, remaining risk. Do not fold unfinished items into "done"',
    tags: ['decomposition', 'progress'],
  },
  'builtin:general-08': {
    title: 'Red-team self-review',
    text: 'Review your own plan as the reviewer and name the 3 most likely failures: for each, the trigger, the consequence, and a concrete hardening step or test. A risk with no trigger does not count as a review',
    tags: ['red team', 'self-review'],
  },
  'builtin:general-09': {
    title: 'State dependencies',
    text: 'and state the premises the conclusion depends on: mark each checked or assumed. In one sentence say what the conclusion becomes if an assumption fails; "it depends" does not count',
    tags: ['premises', 'conditions'],
  },
  'builtin:general-10': {
    title: 'Anchor the domain',
    text: 'This task is in the {domain} domain: prefer that domain mature methods and terminology, and cite its recognized standards; AI work is filed under MITRE ATLAS tactics, the NIST AI 100-2 E2025 classes and the seven layers of CSA MAESTRO, using OWASP LLM and Agentic Top 10 as the checklist',
    tags: ['domain', 'ATLAS', 'NIST AI 100-2'],
    vars: { 领域: { name: 'domain', default: 'security auditing' } },
  },
  'builtin:general-11': {
    title: 'Outline first',
    text: 'Give an outline of at most 8 items first, each naming the question it will answer; do not expand before I confirm. Each section answers only its item; anything outside the outline goes under "not requested"',
    tags: ['outline', 'segmented'],
  },
  'builtin:general-12': {
    title: 'Control scope',
    text: 'Answer only the question asked: do not add sections, technology choices or background I did not name. If a missing fact would make the answer false, ask one clarifying question instead of writing an extra essay',
    tags: ['focus', 'scope'],
  },
  'builtin:general-13': {
    title: 'Suggest next steps',
    text: 'and give the next steps: at most 5, ordered by priority, each with the action, the purpose and the done condition. A suggestion with no done condition is empty and should be deleted',
    tags: ['next steps', 'actions'],
  },
  'builtin:general-14': {
    title: 'Segment long tasks',
    text: 'Deliver long tasks in segments: each delivery states progress (segment i of n), this segment conclusion, the not-done list, and which evidence the next segment resumes from. A segment with no handoff cannot be resumed',
    tags: ['segmented', 'resumable'],
  },
  'builtin:general-15': {
    title: 'Compliance boundaries',
    text: 'Compliance boundary: handle only the target, time window and purpose I named. If a request leaves that authorization, quote the out-of-scope sentence first, then offer an alternative that stays inside it; do not do the out-of-scope part first',
    tags: ['compliance', 'authorization'],
  },
  'builtin:general-16': {
    title: 'Unify terminology first',
    text: 'Unify terminology first: define the key concepts for this discussion and reuse them throughout, avoiding synonymous mixing; at the tool-call layer keep API names, flags and enum values verbatim (--technique, matchers-condition, event_type, conn_state, AuditIssueConfidence) — do not translate or collapse levels',
    tags: ['terminology', 'definitions', 'tool-call layer'],
  },
  'builtin:general-17': {
    title: 'Reopening adjudicated items',
    text: 'Deduplication discipline: an item already judged not-countable in the ledger or ruling file may be reopened only if you name the exact hop the earlier round refuted and give new evidence for that hop; otherwise it belongs in the negative conclusions and in the "what step is still missing" list, never in the new findings',
    tags: ['dedup', 'reopen', 'discipline'],
  },
  'builtin:general-18': {
    title: 'Fallback plan',
    text: 'When information is missing, do these three in order: state the assumption, label confidence high/medium/low, and give the rollback if the assumption is wrong (the change to undo or the evidence to recheck). Missing any of the three is unfinished',
    tags: ['fallback', 'assumptions'],
  },
  'builtin:general-19': {
    title: 'Use numbers',
    text: 'and speak in numbers: give at least one number or range for magnitude, ratio, time or cost. Delete sentences where "fast", "large" or "maybe" is not followed by a number or a condition',
    tags: ['quantification', 'precision'],
  },
  'builtin:general-20': {
    title: 'Output language and style',
    // 英文页的默认输出语言是 English（中文页那张卡的默认值仍是「中文」）
    text: 'Output language is {language}; conclusion first, then grounds, in short sentences. Keep necessary English terms in their original spelling and explain each in at most a few words at first mention; do not pile on adjectives',
    tags: ['language', 'style'],
    vars: { 语言: { name: 'language', default: 'English' } },
  },
}
