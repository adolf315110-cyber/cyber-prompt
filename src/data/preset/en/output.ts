import type { CardI18n } from '../../../types'

/**
 * 输出格式 · 英文英译层（25 张）
 * - 键 = 原卡片 id；vars 的键 = 原(中)文变量名，值为英文变量名与默认值
 * - 约束（由 src/data/preset/presetCardsEn.test.ts 校验）：title ≤ 64 字符、text ≤ 480 字符、tags 2-4、标题与文本唯一
 */
export const OUTPUT_EN: Record<string, CardI18n> = {
  'builtin:output-01': {
    // 英文页不该再要求「用中文输出」——这张卡在英文界面指定英文输出
    title: 'English output',
    text: 'Output requirement: English. Keep technical terms in their original spelling and explain each in a few words at first mention (for example sink, taint, PoC). Use one spelling per term for the whole answer; mixing spellings is unfinished',
    tags: ['English', 'terminology'],
  },
  'builtin:output-02': {
    title: 'Table format',
    text: 'Render comparison information as a table (columns: issue, CWE ID, location, severity Critical to Info, impact, fix suggestion with an applicable diff), followed by a conclusion of at most three lines',
    tags: ['table', 'structure'],
  },
  'builtin:output-03': {
    title: 'Limit length',
    text: 'and keep the whole answer within {length}: the first sentence is the conclusion, then grounds, steps and exceptions. When over the limit, cut background, not the conclusion or the verdict',
    tags: ['length', 'conclusion first'],
    vars: { 篇幅: { name: 'length', default: '500 words' } },
  },
  'builtin:output-04': {
    title: 'Evidence and citations',
    text: 'Every conclusion must cite evidence: file and line, command and output, or a link; label anything unverifiable as inference; when relaying tool output or pages, summarize only and never conclude — keep field names and values verbatim (port with service and version, parameter with its value), no speculation; cite decompiler output as cfunc_t pseudocode, never as source',
    tags: ['evidence', 'citations', 'cfunc_t'],
  },
  'builtin:output-05': {
    title: 'Conclusion first',
    text: 'Start with a one-sentence conclusion, and that sentence must contain the verdict (holds / does not hold / to verify). Then give grounds and details; an opening with no verdict is unfinished',
    tags: ['conclusion first', 'layering'],
  },
  'builtin:output-06': {
    title: 'Numbered steps',
    text: 'and write the procedure as numbered steps: one action, one command and one expected result per step. A reader can follow it without editing parameters; a step missing the command or the expected result is rewritten',
    tags: ['steps', 'actionable'],
  },
  'builtin:output-07': {
    title: 'CVSS output',
    text: 'CVSS 3.1 output: the vector string (e.g. AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H) and score, justifying each metric; add CVSS 4.0 or EPSS references where useful; EPSS/KEV are external measures and a scanner severity is a label — neither belongs in a CVSS vector; list them separately and never convert them into a score',
    tags: ['CVSS', 'scoring', 'EPSS'],
  },
  'builtin:output-08': {
    title: 'Reproduction format',
    text: 'Reproduction format: preconditions → numbered steps (with commands/requests) → expected result → actual result; all four parts are mandatory; for high-severity findings give two mutually independent reproduction paths (e.g. curl and Python requests)',
    tags: ['repro', 'format'],
  },
  'builtin:output-09': {
    title: 'Scale depth to complexity',
    text: 'Scale output depth to task complexity: simple change → changes + verification checklist; standard change → objective, key files, implementation steps, verification; large change → background, scope and impact, proposed solution, alternatives considered, phased plan, verification, migration and rollback. Writing a large change as a simple change, or padding a simple change with background, is unfinished',
    tags: ['tiering', 'verification', 'output structure'],
  },
  'builtin:output-10': {
    title: 'Cite sources',
    text: 'and cite sources for key claims (doc links, standard clauses, source locations); mark claims without a source as experience-based judgment; cite mapping and fingerprint results with the query fields and a timestamp: a crt.sh name_value only means the name appeared in a certificate, and a Shodan product/version is a snapshot, not live state',
    tags: ['sources', 'marking', 'name_value'],
  },
  'builtin:output-11': {
    title: 'Decision log',
    text: 'Decision log: append one line per step, "Step N | decision | outcome | grounds", and name the observation that forced any change of direction; each step is self-contained and can be carried out without earlier steps. A step with no grounds, or one that cannot stand alone, was not logged',
    tags: ['decision log', 'traceability', 'self-contained'],
  },
  'builtin:output-12': {
    title: 'Glossary table',
    text: 'Collect first-appearance abbreviations into a glossary (abbr | full name | one-line explanation) and place it before the body. Later text uses only one form from the table; an abbreviation outside the table, or two translations of one term, is unfinished',
    tags: ['terminology', 'consistency'],
  },
  'builtin:output-13': {
    title: 'No inflated wording',
    text: 'and use restrained wording: no unquantified adjectives such as "severe" or "fatal". Write impact as data or conditions (count, amount, role, precondition); delete a sentence whose adjective is not followed by a number',
    tags: ['wording', 'restraint'],
  },
  'builtin:output-14': {
    title: 'Consistent formatting',
    text: 'Define the output conventions first: section numbering, code-block language tags, table and list usage rules — consistent throughout; the same input should produce the same report structure so several audits can be compared side by side',
    tags: ['format', 'conventions'],
  },
  'builtin:output-15': {
    title: 'Self-check before output',
    text: 'Pre-output self-check: does every conclusion have evidence, are numbers verified, is formatting consistent, is the original question answered? Fix first, then output; at the end list each of my constraints one by one and explain any unmet one; also check the evidence tier of each conclusion: raw bytes, runtime observation, tool verdict and inference must be written separately — a tool verdict is never a fact — and confirm the collection chain is alive',
    tags: ['self-check', 'quality', 'evidence tier'],
  },
  'builtin:output-16': {
    title: 'State assumptions',
    text: 'and open with an Assumptions list: for each unproven premise, state what the conclusion becomes if that assumption is false. Delete an assumption that cannot be falsified; no list means this was not done',
    tags: ['assumptions', 'transparency'],
  },
  'builtin:output-17': {
    title: 'Next-step suggestions',
    text: 'End with a next-step list: 3-5 items in priority order, each with its expected benefit and cost magnitude; also give a retest plan (per finding: retest time, owner, acceptance criteria)',
    tags: ['suggestions', 'priority'],
  },
  'builtin:output-18': {
    title: 'Structured lists',
    text: 'Organize information as structured lists: parallel phrasing within a level, one item per line, one fact per item. An item that packs two or more facts, or a long paragraph used instead of a list, is unfinished',
    tags: ['lists', 'structure'],
  },
  'builtin:output-19': {
    title: 'Paste-ready artifacts',
    text: 'and produce paste-ready artifacts: configs, commands or code blocks written in full, including paths and the key parameters. If the reader still has to rewrite a placeholder description before it runs, it was not delivered',
    tags: ['artifacts', 'paste-ready'],
  },
  'builtin:output-20': {
    title: 'Audience adaptation',
    text: 'Audience: {audience}. For developers, name the file, the function and a change they can apply; for managers, give risk, cost and whether it can ship, with no long code dumps. One answer serves only this audience; mixing both is unfinished',
    tags: ['audience', 'detail level'],
    vars: { 受众: { name: 'audience', default: 'developer' } },
  },
  'builtin:output-21': {
    title: 'Report first-screen contract',
    text: 'Report first screen: title as "[vuln type] in [endpoint] allows [role] to [impact]"; the first sentence must state what an attacker can do (impact first), not a vulnerability intro; steps give a paste-ready raw request; Critical/High add an equivalent reproduction command for a second tool',
    tags: ['report', 'impact first'],
  },
  'builtin:output-22': {
    title: 'Confidence-tagged output',
    text: 'Confidence-tagged output: tag each finding [verified]/[high confidence]/[to verify] — [verified] must cite a runtime observation (request, response, log, reproduction output); having only read the source caps it at [high confidence] and must not be rated; a PoC that does not start from remote input (needs local access, CLI args or an existing shell) caps it at [high confidence]; to-verify items go to an appendix',
    tags: ['confidence', 'output', 'runtime proof'],
  },
  'builtin:output-23': {
    title: 'Dedup and numbering',
    text: 'Dedup and numbering: merge findings with the same file and line, same type within <10 lines, or >80% description similarity; prefix numbers [C-01]/[H-02]/[M-03] and reference them consistently',
    tags: ['dedup', 'numbering'],
  },
  'builtin:output-24': {
    title: 'Report negative results',
    text: 'Negative results belong in the report: list what was tested without findings (with methods) as coverage proof, and note what remains uncovered; in the first pass record candidates generously (list anything remotely possible) and defer the verdict to the verification stage — never drop a lead early; before writing "not observed", prove the collection chain: Zeek missed_bytes=0, no Suricata anomaly events, contiguous EVTX EventRecordID',
    tags: ['coverage', 'negative results', 'anomaly'],
  },
  'builtin:output-25': {
    title: 'Executive summary format',
    text: 'Executive summary, on one page: a risk table (severity × count × asset), the top three fixes each with a cost magnitude, and one combined attack chain. This page alone decides what to fix first; missing a count or a cost is unfinished',
    tags: ['summary', 'management'],
  },
}
