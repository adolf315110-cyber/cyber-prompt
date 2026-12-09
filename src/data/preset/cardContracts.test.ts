import { describe, expect, it } from 'vitest'
import { PRESET_CARDS } from '.'
import { EN_CARDS } from './en'

/**
 * 判据契约测试（regression lock）
 *
 * 目的：锁住几张卡里「必须存在的判定标准」，防止后续改文案时被无声软化、删掉或换成空话。
 *
 * 边界（重要）：本测试只证明「判据文字还在」，**不证明「判据在实践中有效」**。
 * 判据是否真的能提升产出质量，只能靠对比实验验证；这里的绿灯不等于已验证。
 *
 * 维护约定：若刻意调整某张卡的判据，请同步更新对应断言。
 * 不要为了让测试变绿而把判据改虚——那正是本测试要拦的事。
 */

const zhById = new Map(PRESET_CARDS.map((c) => [c.id, c]))

function zh(id: string) {
  const card = zhById.get(id)
  if (!card) throw new Error(`卡库缺少 ${id}`)
  return card
}

function en(id: string) {
  const card = EN_CARDS[id]
  if (!card) throw new Error(`英译层缺少 ${id}`)
  return card
}

describe('判据契约 · 中文层', () => {
  it('sec-audit-10：三段式攻击者模型 + 逐环可达 + 闭环否决', () => {
    const { text } = zh('builtin:sec-audit-10')
    // 三段式：谁 → 从哪 → 打谁
    expect(text).toContain('谁')
    expect(text).toContain('从哪')
    expect(text).toContain('打谁')
    // 可达性要拆成具体环节，不能只留"确认可达"四个字
    expect(text).toContain('可达')
    expect(text).toMatch(/暴露面|通道注册|preload|调用点/)
    // 闭环：任一环不成立即否决，不允许留"疑似"
    expect(text).toMatch(/不成立|不算漏洞/)
    // 否决后必须有去处，否则等于让发现凭空消失
    expect(text).toMatch(/待验证|负结论/)
  })

  it('sec-audit-32：只对已定位面反查 + 要求第二条路径 + 反对铺维度', () => {
    const { text } = zh('builtin:sec-audit-32')
    expect(text).toContain('已定位')
    expect(text).toMatch(/第二条路径|第二条/)
    // 反向约束：不得退化成"把维度铺满"
    expect(text).toMatch(/不为铺满|不为.*铺维度/)
  })

  it('output-22：[已验证] 必须点名运行时观测，只读源码封顶 [高置信]', () => {
    const { text } = zh('builtin:output-22')
    expect(text).toContain('已验证')
    expect(text).toContain('运行时观测')
    expect(text).toContain('高置信')
    // 只读源码不得进入定级
    expect(text).toMatch(/不计级|不参与定级/)
    // 观测要给出可核验的具体形态，不能只说"已验证"
    expect(text).toMatch(/请求|响应|日志|复现/)
  })

  it('sec-audit-04：ReDoS 三条判据必须同时满足才算可利用', () => {
    const { text } = zh('builtin:sec-audit-04')
    expect(text).toContain('嵌套量词')
    expect(text).toContain('输入可控')
    expect(text).toMatch(/长度上限|无长度/)
    // 必须是"三条齐了才成立"的合取，不能退化成任一命中
    expect(text).toMatch(/三条|同时|齐/)
  })
})

describe('判据契约 · 英文层必须与中文层同口径', () => {
  it('sec-audit-10：三段式 + 可达环节 + 闭环否决', () => {
    const { text } = en('builtin:sec-audit-10')
    expect(text).toMatch(/who/i)
    expect(text).toMatch(/from where/i)
    expect(text).toMatch(/against whom/i)
    expect(text).toMatch(/reachab/i)
    expect(text).toMatch(/preload|call site|channel registration|exposed/i)
    expect(text).toMatch(/not a vulnerability|any link fails/i)
  })

  it('sec-audit-32：只对已定位面 + 第二条路径 + 反对铺维度', () => {
    const { text } = en('builtin:sec-audit-32')
    expect(text).toMatch(/located/i)
    expect(text).toMatch(/second path/i)
    expect(text).toMatch(/do not fill|for their own sake/i)
  })

  it('output-22：运行时观测 + 高置信封顶', () => {
    const { text } = en('builtin:output-22')
    expect(text).toMatch(/runtime observation/i)
    expect(text).toMatch(/high confidence/i)
    expect(text).toMatch(/must not be rated|not be rated/i)
  })

  it('sec-audit-04：ReDoS 三条判据的合取', () => {
    const { text } = en('builtin:sec-audit-04')
    expect(text).toMatch(/nested quantifier/i)
    expect(text).toMatch(/attacker-controlled|controlled input/i)
    expect(text).toMatch(/no length limit|length limit/i)
    expect(text).toMatch(/all three|three hold/i)
  })
})

/**
 * 中英跨层契约（2026-10-30，agent 提示词落地轮）
 *
 * 背景：仓库的测试能保证英译层"有翻译、无中文、长度合规"，但保证不了**两层语义等价**——
 * 英文把中文写反了，测试照样绿。本组用例把本轮新增/增补的卡的关键判据词在两层同时锁住。
 * 维护约定：改这些卡的文案时，中英两层的关键词必须一起改。
 */
describe('中英跨层契约 · 本轮新增与增补的卡', () => {
  it('output-11 决策记录：两层都要有"决策记录"这件事', () => {
    expect(zh('builtin:output-11').text).toContain('决策记录')
    expect(zh('builtin:output-11').text).toContain('自包含')
    expect(en('builtin:output-11').text).toMatch(/decision log/i)
    expect(en('builtin:output-11').text).toMatch(/self-contained/i)
  })

  it('output-09 按复杂度分档：两层都要有三档', () => {
    expect(zh('builtin:output-09').text).toMatch(/简单.*标准.*(大|复杂)/)
    const enText = en('builtin:output-09').text
    expect(enText).toMatch(/simple change/i)
    expect(enText).toMatch(/standard change/i)
    expect(enText).toMatch(/large change/i)
  })

  it('pentest-02 环境自检：回连自测这条判据两层都在', () => {
    expect(zh('builtin:pentest-02').text).toContain('OOB')
    expect(zh('builtin:pentest-02').text).toContain('未回连')
    const enText = en('builtin:pentest-02').text
    expect(enText).toContain('OOB')
    expect(enText).toMatch(/no OOB/i)
  })

  it('pentest-39 节奏纪律：不重试 + 放弃条件两层都在', () => {
    expect(zh('builtin:pentest-39').text).toContain('重试')
    expect(zh('builtin:pentest-39').text).toContain('放弃条件')
    const enText = en('builtin:pentest-39').text
    expect(enText).toMatch(/re-running the same command/i)
    expect(enText).toMatch(/abandon criteria/i)
  })

  it('general-05：成功标准与放弃条件必须成对出现', () => {
    expect(zh('builtin:general-05').text).toContain('成功标准')
    expect(zh('builtin:general-05').text).toContain('放弃条件')
    const enText = en('builtin:general-05').text
    expect(enText).toMatch(/success criteria/i)
    expect(enText).toMatch(/abandon criteria/i)
  })

  it('逐项观测纪律：置信度标记中英用同一套词', () => {
    for (const id of ['builtin:sec-audit-25', 'builtin:pentest-33']) {
      expect(zh(id).text, id).toContain('[待验证]')
      expect(zh(id).text, id).toContain('汇总')
      expect(en(id).text, id).toContain('[to verify]')
      expect(en(id).text, id).toMatch(/never summarize/i)
    }
  })
})

describe('判据契约 · 2026-11-03 落地（Vulnhuntr / PentestGPT）', () => {
  it('sec-audit-09 PoC 三道要求：针对本段代码 / 绕过每道校验 / 阻断点降级', () => {
    const t = zh('builtin:sec-audit-09').text
    expect(t).toMatch(/针对这段代码/)
    expect(t).toContain('绕过')
    expect(t).toContain('阻断点')
    const e = en('builtin:sec-audit-09').text
    expect(e).toMatch(/rather than a generic example/i)
    expect(e).toMatch(/bypass every check/i)
    expect(e).toMatch(/blocker/i)
  })

  it('output-22 置信度与远程可达性硬绑定', () => {
    expect(zh('builtin:output-22').text).toContain('远程输入')
    expect(zh('builtin:output-22').text).toContain('[高置信]')
    const e = en('builtin:output-22').text
    expect(e).toMatch(/does not start from remote input/i)
    expect(e).toMatch(/caps it at \[high confidence\]/i)
  })

  it('output-04 只归纳不下结论 + 原样保留字段名与值', () => {
    expect(zh('builtin:output-04').text).toContain('只归纳')
    expect(zh('builtin:output-04').text).toMatch(/字段名与值/)
    const e = en('builtin:output-04').text
    expect(e).toMatch(/summarize only/i)
    expect(e).toMatch(/verbatim/i)
  })

  it('output-24 初筛宽、定性延后', () => {
    expect(zh('builtin:output-24').text).toContain('初筛')
    expect(zh('builtin:output-24').text).toMatch(/定性|复现阶段/)
    const e = en('builtin:output-24').text
    expect(e).toMatch(/first pass/i)
    expect(e).toMatch(/defer the verdict/i)
  })
})

describe('工具调用术语契约 · K 节（网安工具族）', () => {
  // 锁住「调用层术语 + 判据」确实落在卡库的中英双层，而不是只写在术语总表里。
  // 与上面的判据契约同一边界：只证明判据文字还在，不证明实际使用效果。
  const landed: Array<{
    id: string
    zhTerm: string
    enTerm: string
    zhVerdict: string
    enVerdict: string
    tag: string
    enTag?: string
  }> = [
    { id: 'pentest-01', zhTerm: 'DrsGetNCChanges', enTerm: 'DrsGetNCChanges', zhVerdict: '须单列授权', enVerdict: 'need explicit authorization', tag: 'DCSync' },
    { id: 'pentest-05', zhTerm: 'NSE VULN', enTerm: 'vulns.STATE.VULN', zhVerdict: '只是脚本判定', enVerdict: 'script verdict', tag: 'NSE' },
    { id: 'pentest-10', zhTerm: '--risk 3', enTerm: '--risk 3', zhVerdict: '默认禁用', enVerdict: 'off by default', tag: 'nuclei' },
    { id: 'pentest-19', zhTerm: 'can-i --list', enTerm: 'SelfSubjectAccessReview', zhVerdict: '只列自身权限', enVerdict: 'only your own rights', tag: 'SelfSubjectAccessReview' },
    { id: 'pentest-20', zhTerm: 'dig AXFR', enTerm: 'dig AXFR', zhVerdict: '校验解析', enVerdict: 'a CNAME alone is not proof', tag: 'AXFR' },
    { id: 'pentest-24', zhTerm: '--tamper', enTerm: '--tamper', zhVerdict: '非绕过', enVerdict: 'not a bypass', tag: '--tamper' },
    { id: 'pentest-27', zhTerm: 'engine.queue/openGate', enTerm: 'engine.queue/openGate', zhVerdict: '无 gate 不算并发', enVerdict: 'without a gate it is not concurrent', tag: 'gate' },
    { id: 'pentest-34', zhTerm: 'IMDSv2', enTerm: 'X-aws-ec2-metadata-token', zhVerdict: '再判', enVerdict: 'not unreachable', tag: 'IMDSv2' },
    { id: 'pentest-37', zhTerm: 'AuditIssueConfidence', enTerm: 'AuditIssueConfidence', zhVerdict: '只是工具标注', enVerdict: 'tool annotations', tag: 'Comparer' },
    { id: 'pentest-38', zhTerm: '--time-sec', enTerm: '--time-sec', zhVerdict: '默认阈值不算信号', enVerdict: 'not a signal', tag: '--time-sec' },
    { id: 'sec-audit-37', zhTerm: 'Zeek conn_state', enTerm: 'Zeek conn_state', zhVerdict: 'EVTX 4625/4688', enVerdict: 'missing logs prove nothing', tag: 'EVTX' },
    { id: 'output-24', zhTerm: 'missed_bytes', enTerm: 'missed_bytes', zhVerdict: '先证采集完整', enVerdict: 'prove the collection chain', tag: 'anomaly' },
    { id: 'general-16', zhTerm: 'matchers-condition', enTerm: 'matchers-condition', zhVerdict: '不翻译不合并层级', enVerdict: 'do not translate or collapse levels', tag: '调用层', enTag: 'tool-call layer' },
  ]

  for (const r of landed) {
    it(`${r.id} 调用层术语与判据中英同步`, () => {
      const z = zh(`builtin:${r.id}`)
      const e = en(`builtin:${r.id}`)
      expect(z.text).toContain(r.zhTerm)
      expect(e.text).toContain(r.enTerm)
      expect(z.text).toContain(r.zhVerdict)
      expect(e.text).toContain(r.enVerdict)
      expect(z.tags).toContain(r.tag)
      expect(e.tags).toContain(r.enTag ?? r.tag)
    })
  }
})

describe('工具调用术语契约 · L 节（补遗工具族）', () => {
  // 与 K 节同一边界：只证明「调用层术语 + 判据」落在中英双层，不证明实际使用效果。
  const landed: Array<{
    id: string
    zhTerm: string
    enTerm: string
    zhVerdict: string
    enVerdict: string
    tag: string
    enTag?: string
  }> = [
    { id: 'pentest-04', zhTerm: 'staged payload', enTerm: 'staged payload', zhVerdict: '别把静默当没打中', enVerdict: 'silence is not a miss', tag: 'Rank' },
    { id: 'pentest-06', zhTerm: 'Kerbrute --safe', enTerm: 'Kerbrute --safe', zhVerdict: '不算密码错', enVerdict: 'not a wrong password', tag: 'lockout' },
    { id: 'pentest-23', zhTerm: 'baselineState=unchanged', enTerm: 'baselineState=unchanged', zhVerdict: '不等于已修复', enVerdict: 'does not mean fixed', tag: 'SARIF' },
    { id: 'pentest-25', zhTerm: '原始 socket 字节', enTerm: 'raw socket bytes', zhVerdict: '代理里的成功不算数', enVerdict: 'a hit inside the proxy does not count', tag: 'raw socket' },
    { id: 'pentest-26', zhTerm: 'FixedVersion', enTerm: 'FixedVersion', zhVerdict: '别照抄扫描器的 remediation 模板', enVerdict: 'do not paste the scanner remediation template', tag: 'FixedVersion' },
    { id: 'sec-audit-20', zhTerm: 'partialFingerprints', enTerm: 'results[].baselineState', zhVerdict: '别只看退出码', enVerdict: 'not just the scanner exit code', tag: 'baselineState' },
    { id: 'sec-audit-26', zhTerm: 'generations', enTerm: 'generations count', zhVerdict: '否则不可比', enVerdict: 'cannot be compared', tag: 'generations' },
    { id: 'output-07', zhTerm: 'EPSS/KEV', enTerm: 'EPSS/KEV', zhVerdict: '不换算成分值', enVerdict: 'never convert them into a score', tag: 'EPSS' },
    { id: 'output-10', zhTerm: 'crt.sh name_value', enTerm: 'crt.sh name_value', zhVerdict: '是快照不是实时状态', enVerdict: 'is a snapshot, not live state', tag: 'name_value' },
    { id: 'output-15', zhTerm: '工具判定', enTerm: 'tool verdict', zhVerdict: '工具判定不得写成事实', enVerdict: 'a tool verdict is never a fact', tag: '证据层级', enTag: 'evidence tier' },
    { id: 'general-06', zhTerm: 'CPE fuzzy match', enTerm: 'CPE fuzzy matches', zhVerdict: '这些命中都不能当事实', enVerdict: 'none of these hits is a fact', tag: '误报模式', enTag: 'false positive' },
  ]

  for (const r of landed) {
    it(`${r.id} 补遗工具族术语与判据中英同步`, () => {
      const z = zh(`builtin:${r.id}`)
      const e = en(`builtin:${r.id}`)
      expect(z.text).toContain(r.zhTerm)
      expect(e.text).toContain(r.enTerm)
      expect(z.text).toContain(r.zhVerdict)
      expect(e.text).toContain(r.enVerdict)
      expect(z.tags).toContain(r.tag)
      expect(e.tags).toContain(r.enTag ?? r.tag)
    })
  }
})

describe('做法锁死 · 步骤必须写明唯一变更和停止分支', () => {
  const locked = [
    'builtin:pentest-41',
    'builtin:pentest-42',
    'builtin:pentest-43',
    'builtin:pentest-44',
    'builtin:sec-audit-41',
    'builtin:sec-audit-42',
  ]
  for (const id of locked) {
    it(`${id} 中英都有编号步骤、唯一变更和停止`, () => {
      const z = zh(id).text
      const e = en(id).text
      expect(z).toContain('做法锁死')
      expect(z).toContain('不得加试法')
      expect(z).toContain('1）')
      expect(z).toContain('停止')
      expect(e).toContain('Steps are locked')
      expect(e).toContain('do not add probes')
      expect(e).toContain('1)')
      expect(e).toMatch(/stop/i)
    })
  }
})

describe('卡库卫生', () => {
  // 不查 TODO/待补 一类词——卡正文里有正当用法（如要求输出标注未完成项与后续 TODO）。
  // 只查真正会破坏功能的：正文被删空或截断。
  it('每张卡的正文不得为空或被截断', () => {
    for (const card of PRESET_CARDS) {
      expect(card.text.trim().length, `${card.id} 中文正文过短（疑似被删空）`).toBeGreaterThanOrEqual(20)
      expect(card.title.trim().length, `${card.id} 中文标题为空`).toBeGreaterThan(0)
    }
    for (const [id, ov] of Object.entries(EN_CARDS)) {
      expect(ov.text.trim().length, `${id} 英译正文过短（疑似被删空）`).toBeGreaterThanOrEqual(40)
      expect(ov.title.trim().length, `${id} 英译标题为空`).toBeGreaterThan(0)
    }
  })
})
