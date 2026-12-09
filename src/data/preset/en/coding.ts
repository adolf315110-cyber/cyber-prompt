import type { CardI18n } from '../../../types'

/**
 * 编程 · 英文英译层（25 张）
 * - 键 = 原卡片 id；vars 的键 = 原(中)文变量名，值为英文变量名与默认值
 * - 约束（由 src/data/preset/presetCardsEn.test.ts 校验）：title ≤ 64 字符、text ≤ 480 字符、tags 2-4、标题与文本唯一
 */
export const CODING_EN: Record<string, CardI18n> = {
  'builtin:coding-01': {
    title: 'Minimal reproduction first',
    text: 'Build a minimal reproduction first: keep only the triggering path, with fixed input, expected output and actual output, and show it twice under the same input. The root cause must name the function and the branch; before editing, state which hop diverges under which input. A stack trace alone, or a guessed cause, is [to verify] and is not a license to edit',
    tags: ['minimal repro', 'root cause'],
  },
  'builtin:coding-02': {
    title: 'Fix constraints',
    text: 'Fix constraints: the diff covers only the call chain that triggers the defect; public signatures, serialized fields and error codes stay unchanged; match the neighboring style. Give a patch that applies directly, not a full rewrite. A whole-file rewrite, a drive-by refactor, or a line that does not map to this defect is rejected',
    tags: ['minimal change', 'diff'],
  },
  'builtin:coding-03': {
    title: 'Pin the tech stack',
    text: 'Tech stack: {language} + {framework}. Use only APIs still listed in the official docs for that major version; a deprecated API or unofficial workaround must cite its source and the replacement. Pin dependency versions in the lockfile; never write "latest". An example that does not match the current major version is not pinned',
    tags: ['tech stack', 'version'],
    vars: {
      语言: { name: 'language', default: 'TypeScript' },
      框架: { name: 'framework', default: 'React' },
    },
  },
  'builtin:coding-04': {
    title: 'Add edge-case tests',
    text: 'and add tests: at least one case, with the expected result, for null, empty collection, 0, the limit and limit plus 1, interleaved concurrency, timeout, and exhausted retries. Missing any class is not coverage; a happy path alone, or a case with no assertion, is unfinished',
    tags: ['edge cases', 'failure paths'],
  },
  'builtin:coding-05': {
    title: 'Contract before code',
    text: 'Define the contract before implementation: input types and bounds, success-body fields, error codes, whether retry is allowed, timeout in milliseconds, and the idempotency key. When code and contract disagree, change the code, not the contract. A contract missing error codes or the timeout is not defined',
    tags: ['interface design', 'contract'],
  },
  'builtin:coding-06': {
    title: 'Complexity analysis',
    text: 'and give complexity: write both time and space as O(?), name which resource blows up first as n grows (CPU, memory, query count, or lock wait), and give the order of magnitude at one concrete n. No baseline number, or only "fast" or "acceptable", is not an analysis',
    tags: ['performance', 'complexity'],
  },
  'builtin:coding-07': {
    title: 'Error handling strategy',
    text: 'Error handling: recoverable errors return a specific code and may be retried a bounded number of times; unrecoverable errors fail closed and keep the scene. Logs carry a request id and omit secrets, tokens and document numbers. External messages show no stack, SQL or internal path. A design that misses any of these three is rejected',
    tags: ['error handling', 'sanitization'],
  },
  'builtin:coding-08': {
    title: 'Small steps',
    text: 'Work in small steps: each step changes one behavior, must end compilable with existing tests green, and is its own reversible commit. If an unrelated refactor is mixed in, or the step cannot be reverted alone, stop and do not stack more work on it',
    tags: ['small steps', 'rollback'],
  },
  'builtin:coding-09': {
    title: 'Add regression tests',
    text: 'and add a regression test for this behavior: write the failing assertion first, with input, call and expected result, confirm the failure, then implement until it passes. A test with no recorded failure, or an assertion that only checks "does not throw", is not a regression test',
    tags: ['regression test', 'TDD'],
  },
  'builtin:coding-10': {
    title: 'Code review checklist',
    text: 'Review checklist: names show units and null meaning; duplicated logic exists in one place; boundary and failure branches have tests; no unreferenced code. Comments state invariants, failure behavior and trade-offs, not a retelling of the code. A review that skips failure-branch tests does not pass',
    tags: ['review', 'self-check'],
  },
  'builtin:coding-11': {
    title: 'Compatibility check',
    text: 'Compatibility check: mark each public API, JSON field, error code and migration script as compatible, needs migration, or incompatible. An incompatible change needs migration steps, a data backfill and a rollback. No rollback, or a bare "backward compatible" that does not list fields, means do not merge',
    tags: ['compatibility', 'migration'],
  },
  'builtin:coding-12': {
    title: 'Start from the data model',
    text: 'Fix the data invariants before the flow: list legal and forbidden state combinations, block illegal states with types, CHECK constraints or a state machine, and add one test that tries a forbidden combination. An invariant that exists only in a comment, with no constraint or test, is undesigned',
    tags: ['data model', 'invariants'],
  },
  'builtin:coding-13': {
    title: 'Explain trade-offs',
    text: 'and compare at least one alternative in one table: complexity, p95 or query count, files changed, and rollback cost. The chosen reason must point at a row. "More elegant" or "clearer" without a number is not a trade-off and is rewritten',
    tags: ['trade-offs', 'balance'],
  },
  'builtin:coding-14': {
    title: 'Tech stack constraints',
    text: 'Tech stack: {language} {version}; follow that version\'s idioms and introduce no unconfirmed third-party dependencies; pin a lockfile and freeze installs in CI, review each install script because it runs with developer and runner privileges, and keep internal package names unresolvable from the public registry (dependency confusion)',
    tags: ['tech stack', 'dependencies', 'lockfile'],
    vars: {
      语言: { name: 'language', default: 'Python' },
      版本: { name: 'version', default: '3.12' },
    },
  },
  'builtin:coding-15': {
    title: 'Test strategy',
    text: 'Test strategy: at least one unit test per core branch; boundaries and failures in their own group; stub external IO and assert call count and arguments. The suite must pass repeatedly within 30 seconds with no network. A case that needs the real network, or a fixed order, to pass is not the strategy',
    tags: ['testing', 'strategy'],
  },
  'builtin:coding-16': {
    title: 'Check existing usage first',
    text: 'Search the repo for the existing solution first: match naming, error handling and directory placement, and name the file you aligned with. A new library or pattern is allowed only when you state which requirement the existing approach misses. If you cannot say why it is insufficient, stay consistent and do not add it',
    tags: ['consistency', 'conventions'],
  },
  'builtin:coding-17': {
    title: 'Runnable verification',
    text: 'and provide a copy-paste verification: one command or a script of at most 30 lines, with the working directory, a sample input and the pass condition (exit code or key output). It counts only if it still runs on a clean machine. A description of steps with no executable command is not verification',
    tags: ['verification', 'runnable'],
  },
  'builtin:coding-18': {
    title: 'Data consistency',
    text: 'Data consistency: state the transaction boundary, isolation level, idempotency key and compensation. For "commit succeeded but downstream failed", "duplicate request" and "crash after commit", write the final state. If you cannot write that state, mark it unverified; do not call it checked',
    tags: ['transactions', 'idempotency'],
  },
  'builtin:coding-19': {
    title: 'Quantify before optimizing',
    text: 'Quantify before you optimize: give the pre-change baseline, including sample size, p50, p95, whether the bottleneck is CPU, IO or a lock, and the command used to measure it. A suggestion with no profile is a guess and is not a change yet; delete sentences that only say it seems slow',
    tags: ['performance', 'quantification'],
  },
  'builtin:coding-20': {
    title: 'Update docs and changelog',
    text: 'and update the change note: one line each for affected callers, migration steps, the feature flag and the rollback command, plus which behavior returns after rollback. Missing the rollback command, or the check after rollback, means the docs are unfinished',
    tags: ['docs', 'changes'],
  },
  'builtin:coding-21': {
    title: 'Logging and observability',
    text: 'Logging and observability: put a request id on the critical path and record {metric}; write alert thresholds as numbers, with the window and how long the condition must hold before it fires. Also say which field to read first. Adding a log line without the diagnosis step is unfinished',
    tags: ['logging', 'observability'],
    vars: { 监控维度: { name: 'metric', default: 'error rate / latency / throughput' } },
  },
  'builtin:coding-22': {
    title: 'Check secure defaults',
    text: 'and check secure defaults: write timeouts, body size and collection length as numbers; default privileges are the smallest set. Dependency failure, parse failure and auth failure fail closed. If any of those failures is allowed through, or a limit is written as "reasonable", the check was not done',
    tags: ['secure defaults', 'fail-closed'],
  },
  'builtin:coding-23': {
    title: 'Refactoring steps',
    text: 'Refactoring steps: lock current inputs and outputs with characterization tests covering at least one main path and one failure path, then replace one function at a time with tests staying green. A behavior change needs its own commit and a stated difference. A behavior change hidden inside a refactor is a defect',
    tags: ['refactoring', 'behavior unchanged'],
  },
  'builtin:coding-24': {
    title: 'Mark unfinished items',
    text: 'and list unfinished items: for each, the temporary approach, the trigger, the replacement deadline, and what must not be done before that deadline. A TODO with no replacement condition or no deadline is unfinished, is not a delivery, and is not left as an ownerless comment',
    tags: ['TODO', 'tech debt'],
  },
  'builtin:coding-25': {
    title: 'Commit message standard',
    text: 'Commit standard: one commit contains one behavior change; the subject says why, not a file list; the body lists the user-visible change, the risk and the rollback command. A commit mixed with unrelated formatting, or a subject that only says fix with no reason, is sent back',
    tags: ['commit', 'standard'],
  },
}
