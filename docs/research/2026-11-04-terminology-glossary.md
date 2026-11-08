# 专业术语表（2026-11-04）

> **口径**：本仓库只**收集专业术语**——标准编号、漏洞类别、攻击手法、协议/字段/工具名、框架与基线名称，以及工具的操作指令与内部调用术语（对象、API、字段、枚举与机制，见 J 节逆向工具族、K 节网安工具族主线、L 节补遗工具族）。
> 不收录第三方提示词原文，不做 agent 提示词结构研究；内容只取自公开标准、类目索引与各工具公开的 API / 字段文档。
> **用途**：给 150 张预置卡做「术语密度强化」。卡文案里标准术语一律保留英文原名与编号，让提示词对 AI 呈现专业信号，也让界面搜索能按术语命中。
> **沿革**：第一轮 `2026-10-19-terminology-sources.md`（6 个来源）、写法标准 `2026-10-19-security-prompt-research.md`、第三/四轮 `2026-10-29-terminology-round3.md`（4 个来源 + 候选池）。本文档是**汇总与收束**：把散在各轮记录里的术语按域重排成一张可查表，并消化此前「已收集但未落卡」的候选池。轮次文档保留原有沿革，不改动。
> **保持不变**：卡库恒 150 张、分类配额 40/40/25/25/20、中文标题 ≤24 字 / 正文 ≤160 字、英文层 ≤64 / ≤480、tags 2-4、中英双层同步。

---

## 一、术语来源（词表源，不是提示词源）

只列**提供术语/分类体系**的公开资料。均为标准文档、测试指南、类目索引或公开的 API / 字段字典，用来核对术语拼写与归属，不引用其中的指令文本。

| # | 来源 | 类型 | 提供什么 |
|---|------|------|----------|
| 1 | [OWASP WSTG](https://github.com/OWASP/wstg) | 测试指南 | 12 类测试编号（INFO/CONF/IDNT/ATHN/ATHZ/SESS/INPV/ERRH/CRYP/BUSL/CLNT/APIT）与测试名 |
| 2 | [OWASP API Security Top 10 (2023)](https://owasp.org/API-Security/) | 风险清单 | API1–API10 编号与官方命名 |
| 3 | [OWASP MASVS / MASTG](https://mas.owasp.org/) | 移动标准 | STORAGE/CRYPTO/AUTH/NETWORK/PLATFORM/CODE 六域 |
| 4 | [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) | 验证标准 | L1/L2/L3 控制项 |
| 5 | [OWASP CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | 速查表索引 | 交叉核对术语拼写 |
| 6 | [OWASP LLM Top 10 (2025)](https://genai.owasp.org/llm-top-10/) | 风险清单 | LLM01–LLM10 |
| 7 | [OWASP Agentic Top 10 (2026)](https://genai.owasp.org/) | 风险清单 | ASI01–ASI10；同源 Agentic Skills Top 10（AST01–AST10） |
| 8 | [MITRE CWE](https://cwe.mitre.org/) | 缺陷枚举 | CWE 编号与名称 |
| 9 | [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) | 类目索引 | 63 个漏洞类目目录名 |
| 10 | [InternalAllTheThings](https://github.com/swisskyrepo/InternalAllTheThings) | 类目索引 | 域/云/CI-CD 深目录术语 |
| 11 | [HackTricks](https://github.com/HackTricks-wiki/hacktricks) | 方法论索引 | 网络协议攻击、取证、沙箱逃逸 |
| 12 | [Awesome-Redteam](https://github.com/Threekiii/Awesome-Redteam) | 中文术语体系 | 信息收集/权限维持/凭据获取/防护规避等中文类目 |
| 13 | [awesome-agent-skills · test-catalog](https://github.com/khasky/awesome-agent-skills) | 测试目录 | WSTG 11 类、API Top 10、MASVS、KEV、STRIDE、denial-of-wallet、multi-tenancy |
| 14 | 同上 · checklists | CWE 锚定清单 | 十类审计清单逐条带 CWE 编号 |
| 15 | [simota/agent-skills · ai-red-teaming](https://github.com/simota/agent-skills) | AI 红队手册 | LLM Top 10 / Agentic Top 10 / AST / ATLAS / NIST AI 100-2 / MAESTRO / ASR 基线 |
| 16 | 同上 · agents-and-mcp | MCP 服务端 | confused deputy、session id、schema 强制、工具输出回灌 |
| 17 | [MITRE ATLAS](https://atlas.mitre.org/) / [NIST AI 100-2 E2025](https://csrc.nist.gov/) / [CSA MAESTRO](https://cloudsecurityalliance.org/) | AI 威胁框架 | 战术分层、三分类、七层模型 |
| 18 | [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) / [FIRST EPSS](https://www.first.org/epss/) / [FIRST CVSS](https://www.first.org/cvss/) | 定级度量 | 收录目录、利用概率、评分向量 |
| 19 | Burp Suite Montoya API / Extender 接口文档 | 接口字典 | `MontoyaApi` / `AuditIssueConfidence` / `AuditInsertionPoint` / `CollaboratorClient` |
| 20 | nuclei 模板字段文档、sqlmap 参数文档 | 字段字典 | `matchers-condition` / `matcher.type` / `--technique` / `--risk` / `--tamper` |
| 21 | Nmap NSE 与 `vulns` 库文档、`nmap-service-probes` | 脚本字典 | `portrule` / `vulns.STATE` / CPE match 行 |
| 22 | Impacket / Certipy / BloodHound 文档，MS-KILE / MS-ICPR / MS-DRSR 协议规范 | 协议字段字典 | `DrsGetNCChanges` / `S4U2self` / `msPKI-Certificate-Name-Flag` / 图边名 |
| 23 | 各云 IMDS / IAM 文档、Kubernetes RBAC 与 API 参考 | 权限字段字典 | `X-aws-ec2-metadata-token` / `SelfSubjectRulesReview` / `verbs` |
| 24 | Zeek 日志字段、Suricata EVE JSON、Sigma / YARA、Windows EVTX 事件字典 | 日志字段字典 | `conn_state` / `event_type` / `EventRecordID` / `detection` |
| 25 | Metasploit Framework / Cobalt Strike / Sliver / Mythic 文档 | 模块与 profile 字典 | `CheckCode` / `Rank` / `Malleable C2 profile` / `BOF BeaconDataParse` / `listener` |
| 26 | hashcat / John the Ripper / Hydra / Kerbrute / NetExec 文档 | 攻击模式与输出字典 | `-m` / `-a` / `--show` / `--potfile` / `-M <module>` / `--pass-pol` |
| 27 | SARIF 2.1.0 规范、Trivy / Grype / Syft / CycloneDX / SPDX / OSV / VEX 文档 | 报告与物料清单字段字典 | `results[].level` / `baselineState` / `partialFingerprints` / `purl` / `analysis.state` |
| 28 | ZAP API / WPScan / Nikto / testssl.sh / sslyze / JA4 文档 | 扫描与指纹字段字典 | `riskcode` / `confidence` / `JA4` / `JARM` / `ANOMALY_SCORE` |
| 29 | garak / PyRIT / promptfoo / ART / LLM Guard / NeMo Guardrails 文档 | AI 评测字段字典 | `probe` / `detector` / `generations` / `ASR` / `scorer` / `score_value` |
| 30 | Amass / crt.sh / Shodan / Censys / FOFA / urlscan / Falco / Tetragon / Wazuh / ModSecurity CRS 文档 | 测绘与运行时防护字段字典 | `name_value` / `icon_hash` / `syscall_event_drops` / `TracingPolicy` / `rule.level` |

抓取通道沿用前几轮：jsDelivr 数据接口列目录（`data.jsdelivr.com/v1/package/gh/<owner>/<repo>@<branch>/flat`）、CDN 直取文件，不触发 GitHub 未认证 API 限流。

---

## 二、术语表

格式：`术语 / 编号` — 中文含义 — 备注（分类归属、易混点）。**全部为术语本身，不含任何指令、模板或提示词文本。**

### A. 标准 · 框架 · 编号体系

| 术语 | 中文 | 备注 |
|---|---|---|
| WSTG | Web 安全测试指南 | 分类前缀：INFO / CONF / IDNT / ATHN / ATHZ / SESS / INPV / INJT / ERRH / CRYP / BUSL / CLNT / APIT |
| WSTG-ATHN | 认证测试 | 弱口令、枚举、锁定、找回密码 |
| WSTG-SESS-10 | 会话测试（JWT） | 令牌校验类 |
| WSTG-ERRH-02 | 错误处理测试 | fail-open 归属此类 |
| ASVS | 应用安全验证标准 | L1/L2/L3 |
| MASVS | 移动应用安全验证标准 | 六域见 G 节 |
| MASTG | 移动安全测试指南 | MASVS 的配套测试项 |
| OWASP API Security Top 10 2023 | API 安全十大风险 | API1–API10，见 B/D 节 |
| OWASP LLM Top 10 2025 | 大模型应用十大风险 | LLM01–LLM10 |
| OWASP Agentic Top 10 2026 | 智能体十大风险 | ASI01–ASI10 |
| OWASP Agentic Skills Top 10 | 智能体技能十大风险 | AST01–AST10 |
| CWE / CWE Top 25 | 通用缺陷枚举 / 前 25 | 编号见 C 节 |
| CVE | 通用漏洞披露 | 具体漏洞编号 |
| CVSS 3.1 / CVSS 4.0 | 通用漏洞评分系统 | 向量度量 AV/PR/UI/S/C/I/A |
| EPSS | 漏洞利用预测评分 | 概率，非严重度 |
| CISA KEV | 已知被利用漏洞目录 | 收录即高危 |
| STRIDE | 六类威胁建模 | Spoofing/Tampering/Repudiation/Info leak/DoS/Elevation |
| CIS Benchmarks | CIS 配置基线 | 配置项核对 |
| MITRE ATLAS | AI 系统对抗威胁知识库 | 战术分层 |
| NIST AI 100-2 E2025 | 对抗性机器学习分类 | 三分类 |
| CSA MAESTRO | 多智能体威胁建模 | 七层 |
| RoE | 测试授权约定 | 目标/时间窗/速率/禁止动作 |
| 等保 / 个保法（PIPL） | 合规面向 | 合规影响表述 |
| DFD | 数据流图 | 入口到存储的变换节点 |
| SBOM | 软件物料清单 | 依赖清单 |
| ASR | 攻击成功率 | AI 护栏判定基线，非单个模型指标 |
| Pass / Fail / N/A / NOT ASSESSED | 基线核对结论 | 未覆盖不得默认通过 |

### B. 漏洞类型 · 攻击手法（服务端）

| 术语 | 中文 | 备注 |
|---|---|---|
| SQLi / NoSQL Injection | SQL / NoSQL 注入 | NoSQL 对象操作符 `$gt` 绕过 |
| Blind SQLi / time-based / OOB | 盲注 / 时间型 / 带外 | `SLEEP(10)`、DNS 回连 |
| Second-order Injection | 二阶注入 | 先存后取再拼进查询 |
| OS Command Injection | 命令注入 | `;id` |
| SSTI / CSTI | 服务端 / 客户端模板注入 | `{{7*7}}`、`${7*7}` |
| SpEL / OGNL / MVEL | 表达式注入 | Java 生态 |
| LDAP / XPath Injection | 目录 / XPath 注入 | — |
| CRLF / HTTP Response Splitting | 响应拆分 | 头注入 |
| Log Injection / CSV Injection | 日志 / CSV 公式注入 | 表格公式执行 |
| SSI / LaTeX Injection | 服务端包含 / LaTeX 注入 | 解析类 |
| ORM raw SQL / ORM Leak | ORM 原生 SQL 拼接 / ORM 信息泄露 | 前者已落卡，后者候选 |
| Insecure Deserialization | 不安全反序列化 | `readObject` / `unserialize` / `pickle` / JSON 多态 / YAML |
| gadget chain | 利用链 | Commons-Collections / Fastjson |
| Java RMI | Java 远程方法调用 | 反序列化入口 |
| Path Traversal / Zip Slip | 路径穿越 / 解压路径穿越 | `../`、绝对路径、UNC、符号链接 |
| Client-side Path Traversal | 客户端路径穿越 | 候选池 |
| XXE / XEE / billion laughs | 外部实体 / 实体膨胀 | 解析类 |
| XSLT / schema external reference | XSLT / schema 外部引用 | 解析类 |
| IDOR / BOLA / BFLA | 越权 / 对象级 / 功能级授权缺失 | 水平与垂直越权 |
| Mass Assignment | 批量赋值 | CWE-915；`role` / `is_admin` / `tenant_id` |
| BOPLA / BOLA (property) | 属性级授权 / 过量数据暴露 | OWASP API3 |
| field-level authorization | 字段级鉴权 | GraphQL resolver 内常见漏检 |
| tenant scoping | 租户范围限定 | 缺失即跨租户 IDOR |
| Race Condition / TOCTOU | 竞态 / 检查与使用时间差 | 双花、超额、状态错乱 |
| Transaction isolation level | 事务隔离级别 | 竞态判据 |
| State-machine skip | 状态机跳跃 | 跳过支付 |
| Callback replay | 回调重放 | 支付/通知 |
| Precision overflow | 精度溢出 | 资金类 |
| ReDoS | 正则灾难性回溯 | 三判据：嵌套量词 + 输入可控 + 无长度上限 |
| Type Juggling | 类型松散比较 | PHP `"0e…"` 魔法哈希；PHP 8 起 `"1abc"==1` 为 false |
| Prototype Pollution | 原型链污染 | `__proto__` / `constructor.prototype` |
| UAF / OOB | 释放后使用 / 越界 | 内存类 |
| fail-open | 失败即放行 | 鉴权吞异常、限流器后端不可达放行 |
| Open Redirect | 开放重定向 | CWE-601；解析后比对而非前缀匹配 |
| Host Header Injection | Host 头注入 | 污染绝对 URL 与缓存键 |
| CORS Misconfiguration | CORS 通配 | 与 Public Access ACL 并列 |
| SSRF | 服务端请求伪造 | `169.254.169.254`、gopher/dict/file |
| DNS rebinding | DNS 重绑定 | SSRF 白名单绕过 |
| IMDSv1 / IMDSv2 | 云元数据服务 | 配合 SSRF 取临时凭据 |
| HTTP Request Smuggling | 请求走私 | CL.TE / TE.CL / TE.TE |
| HTTP/2 downgrade | HTTP/2 降级 | 前后端解析差异 |
| Response-queue desync | 响应队列错位 | 走私判定信号 |
| Web Cache Deception / Poisoning | 缓存欺骗 / 缓存投毒 | unkeyed 头 `X-Forwarded-Host` / `-Scheme` |
| HPP | HTTP 参数污染 | 重复参数 |
| WAF bypass | WAF 绕过 | URL/Unicode/双重编码、chunked、HPP |
| Unicode normalization NFC / NFKC | Unicode 归一化与形近字 | 本轮新落卡 |
| Clickjacking | 点击劫持 | `X-Frame-Options` / CSP `frame-ancestors` |
| DOM Clobbering | DOM 覆盖 | `id`/`name` 覆盖全局对象 |
| Reverse Tabnabbing | 反向标签劫持 | `window.opener` 缺 `noopener` |
| postMessage origin check | 消息来源校验 | 客户端面 |
| WebSocket handshake auth | 握手鉴权 | 客户端面 |
| CSS Injection | CSS 注入 | 客户端面 |
| DOM sink / JS execution sink | DOM 执行汇点 | `eval` / `innerHTML` / `document.write` |
| XSS: Reflected / Stored / DOM | 反射 / 存储 / DOM 型 XSS | CWE-79；`location.hash`、`javascript:` 协议 |
| XSSI | 跨站脚本包含 | 候选池 |
| SAML XSW / signature stripping | 签名包裹 / 签名剥离 | 单点登录 |
| OIDC assertion | OIDC 断言 | `aud`/`iss`/`alg`/`nonce` |
| JWT alg:none / algorithm confusion | 算法置空 / RS256→HS256 混淆 | 公钥当 HMAC 密钥 |
| JWT kid / jku / x5u | 密钥标识 / JWK 集 URL / X.509 URL 头 | 本轮新落 `jku` / `x5u` |
| PKCE downgrade | PKCE 降级 | OAuth |
| redirect_uri bypass | 回调地址匹配绕过 | OAuth |
| Session Fixation / Session Puzzling | 会话固定 / 会话混淆 | 会话类 |
| Session ID rotation / Remember-Me | 会话 ID 轮换 / 记住我 | 会话类 |
| Account Takeover (ATO) | 账号接管 | 重置密码 Host 头投毒、OAuth 绑定劫持 |
| Password spraying / credential stuffing | 口令喷洒 / 撞库 | 认证类 |
| User enumeration | 用户枚举 | 响应差异与时序 |
| HTTP Verb Tampering | HTTP 方法篡改 | WSTG 类目 |
| Feature Flag Bypass | 功能开关绕过 | 配置类 |
| BOLA via cache key | 缓存键越权 | 共享状态类 |
| kill chain | 攻击链 | 低危点串联 |

### C. CWE 编号（卡库已引用）

| 编号 | 含义 | 落点 |
|---|---|---|
| CWE-79 | XSS | sec-audit-31 |
| CWE-94 | 代码生成控制不当（Actions 表达式插值进 `run:`） | sec-audit-14 |
| CWE-208 | 时序侧信道（应用 `hmac.compare_digest`） | sec-audit-39 |
| CWE-308 | 单因素/未重新验证（step-up MFA） | sec-audit-40 |
| CWE-338 | 弱伪随机数 | sec-audit-39 |
| CWE-345 | 客户端可读的会话状态可伪造 | sec-audit-07 |
| CWE-384 | Session Fixation 变体 / session id 不是凭据 | sec-audit-16 |
| CWE-441 | confused deputy（令牌透传） | sec-audit-16 |
| CWE-601 | 开放重定向 | sec-audit-30 |
| CWE-613 | 会话/令牌未失效（refresh token 重放） | sec-audit-40 |
| CWE-74 | 注入族（工具输出回灌模型） | sec-audit-16 |
| CWE-778 | 审计日志缺失（actor vs effective_user） | sec-audit-40 |
| CWE-79 | 见上 | — |
| CWE-913 | 动态管理代码资源控制不当（`pull_request_target`） | sec-audit-14 |
| CWE-915 | 自动绑定写越权字段 | sec-audit-22 |
| CWE-916 | 口令哈希强度不足（cost factor） | sec-audit-39 |
| CWE-1240 | 自研/不安全密码学套件 | sec-audit-39 |
| CWE-1336 | SSTI（用户输入当模板源） | sec-audit-22 |
| CWE-1357 | 依赖未固定到可信版本（action 未锁 commit SHA） | sec-audit-14 |

> CWE-79 重复行是编号表的自然结果，卡库内只引用一次。

### D. 认证 · 会话 · 令牌字段

`AuthN` / `AuthZ`（认证与授权分离）、`bcrypt` / `Argon2id` / `scrypt` + `cost factor`、`hmac.compare_digest`、`IV/nonce reuse`、`ECB`、`PRNG`、`TLS weak cipher suite`、`claims` (`role` / `sub` / `aud` / `iss` / `exp` / `nonce` / `alg`)、`refresh token rotation` / `replay detection`、`step-up authentication`、`actor` vs `effective_user`、`MFA`、`DPAPI`、`STS` / `IAM policy escalation`、`presigned URL`、`object storage ACL`、`K8s RBAC` / `Secret mount`、`container escape`。

### E. 云 · 内网 · 供应链 · CI-CD

`Kerberoasting` / `AS-REP Roasting` / `Timeroasting`、`LLMNR` / `NBT-NS` / `mDNS poisoning`、`NTLM Relay`、`ADCS ESC1–ESC15`、`Golden Certificate`、`delegation`（unconstrained / RBCD / S4U / Bronze Bit）、`relay-coerce`、`shadow credentials`、`gMSA` / `dMSA` / `LAPS`、`AMSI` / `EDR bypass`、`LOLBins`、`IOC`、`MDT` / `SCCM` / `SCOM` / `WSUS`、`lockfile`、`EOL`、`typosquatting`、`dependency confusion`、`Poisoned Pipeline Execution`、`GitHub Actions` / `GitLab CI` / `Azure DevOps`、`pull_request_target`、`install scripts`、`AWS IMDS` / `Cognito` / `S3` / `SSM`、`Azure KeyVault` / `Intune`、`CDN origin` / `WAF virtual patch`。

### F. AI · LLM · Agent

`Prompt Injection`（直接 / 间接）、间接注入三形态（PDF 白字、HTML 注释、图像隐写）、`LLM01` / `LLM05` / `LLM06` / `LLM07` / `LLM08` / `LLM10`、`RAG` 跨租户检索 / `vector store poisoning`、`tool privilege escalation`、`system prompt leakage`、`unbounded consumption`、`denial-of-wallet`、`ASR`（200 次尝试约 78.6% 突破 / 10 次约 50%）、`adaptive attack` 对已发表提示级防御绕过率 >90%、`guardrail outside the model`、`confused deputy`、`session id is not a credential`、`parameter schema enforced server-side`、`tool output re-ingestion`、`deterministic authorization`、`least autonomy`、`MCP`、`ASI01–ASI10`、`AST01–AST10`（skill 注册表投毒、manifest 签名 `ed25519`、权限范围最小化）、`MITRE ATLAS` 战术分层、`NIST AI 100-2 E2025` 三分类、`CSA MAESTRO` 七层。

### G. 客户端 · 移动端 · 解析

`MASVS-STORAGE` / `-CRYPTO` / `-AUTH` / `-NETWORK` / `-PLATFORM` / `-CODE`、`certificate pinning`、`Frida` / `objection`、`exported component` / `ContentProvider`、`WebView JS bridge`、`deep-link hijacking` / `URL scheme`、`keystore`、`biometric bypass`、`debuggable build`、`sourcemap` / `webpack chunk`、`bundle`、`contextBridge` / `preload` / `session partition (persist:)`、`setPermissionCheckHandler` / `setPermissionRequestHandler`、`DSI`、`Electron`、`localStorage plaintext token`、`CSP frame-ancestors`、`Cross-Origin-Opener-Policy`、`noopener`。

### H. 定级 · 度量 · 统计

`Critical → Info` 分级、`[已验证]` / `[高置信]` / `[待验证]`、`Exploitable` / `needs preconditions` / `theoretical`、`runtime observation`、`static ceiling`、`reachability argument`、`severity ceiling`、`CVSS 3.1 vector (AV/PR/UI)`、`CVSS 4.0`、`EPSS`、`CISA KEV`、`exposure window`（泄露时间窗，轮换 ≠ 撤销）、`≥2σ`、交错采样 / 均值 / 标准差、`nonce marker`（8 位以上随机标记）、`per-sink subdomain`、`response-body diff`、`≥10 alternating requests`、`[to verify]` / `NOT ASSESSED`。

### I. 方法 · 工具 · 协议名

`SAST` / `DAST`、`threat modeling` / `trust boundary` / `attack surface`、`source→sink` / `taint propagation` / `sanitizer`、`minimal PoC`、`regression test`、`attack surface mapping`、`Asset Discovery` / `CT logs` / `shadow asset`、`Burp project` / `HAR`、`Arjun`、`hashcat`、`interactsh` / `Collaborator` / `DNSLog`、`OOB`、`CSP` / `CORS` / `HSTS`（作为配置项名）、`SPF` / `DKIM` / `DMARC`、`wildcard DNS` / `CNAME dangling` / `subdomain takeover`、`Transfer-Encoding` / `chunked`、`gopher` / `dict` / `file` 协议链、`HTTP/2 multiplexing` / `single-packet multi-request`、`introspection` / `field suggestion` / `depth & complexity DoS` / `batch & alias`。

### J. 工具调用术语（内部机制层）

前九节收的是「叫什么」，J.8 收的是「怎么敲」。**J.1–J.7 收的是调用工具时真正要说清的东西：用哪个 API、返回什么对象、核对哪个字段或枚举、以及哪一层结果不可信。**

只写快捷键或命令行，模型仍会把伪代码、反汇编与运行时观测混成一层证据；写清调用层，指令才能落到可核对的对象上。例如「用 IDA 看引用」是空的，`idautils.XrefsTo(ea) → xrefblk_t`，按 `.type` 的 `fl_CN`/`fl_CF` 区分普通调用与远调用、`dr_R`/`dr_W` 区分读写，才是可核对的指令。

#### J.1 IDA / Hex-Rays：SDK 对象与反编译器层级

| 调用 | 返回 / 对象 | 要核对什么 |
|---|---|---|
| `ida_bytes.get_wide_byte(ea)` / `patch_byte` | 原始字节 | IDA 是否把数据误标成代码 |
| `ida_ua.decode_insn(insn, ea)` | `insn_t` / `op_t` | 操作数类型 `o_reg` / `o_mem` / `o_phrase` / `o_displ` / `o_imm` / `o_near` |
| `ida_funcs.get_func(ea)` | `func_t` / `range_t` / `func_tail_t` | 函数边界、`chunked function` / `thunk` 误判 |
| `idautils.XrefsTo(ea, flags)` / `XrefsFrom` | `xrefblk_t` | `.type`：`fl_CN` 普通调用 / `fl_CF` 远调用 / `fl_JN` / `fl_JF` 跳转 / `dr_R` 读 / `dr_W` 写 / `dr_O` 偏移 |
| `ida_xref.add_cref` / `add_dref` | — | 补上间接调用造成的引用断链 |
| `ida_hexrays.decompile(ea)` | `cfunc_t` / `hexrays_failure_t` | 失败原因；`sp-analysis failed`、`positive sp value` 时伪代码不可信 |
| `cfunc_t.body` / `ctree` | `cinsn_t` / `cexpr_t` / `citem_t` / `cot_*` | 表达式树结构，别把 F5 的文本当结构 |
| `ctree_visitor_t` / `ctree_parentee_t` | `visit_insn` / `visit_expr` | 遍历改写时保留父节点上下文 |
| `cfunc_t.lvars` / `set_lvar_type` | `lvar_t` / `lvar_uservec_t` / `tinfo_t` | 类型传播结果，核对 `is_stk_var` / `is_reg_var` |
| `gen_microcode()` | `mba_t` / `mblock_t` / `minsn_t` / `mop_t` | **下沉到微码**：伪代码与汇编冲突时以 microcode 为准 |
| `mop_d` / `mop_S` / `mop_v` / `mop_a` / `mop_r` / `mop_n` | 微码操作数种类 | 区分寄存器、栈变量、全局、立即数 |
| `MMA_*` 成熟度 / `vd` / `optblock_t` | 优化 pass 阶段 | 决定哪一层 IR 可比对 |
| `ida_typeinf.apply_cdecl` / `apply_type` / `get_idati()` | `til` 类型库 / local types | 签名套用与结构体还原 |
| `ida_struct` / `ida_enum` / `ida_frame.get_frame` | `struc_t` / `member_t` / 栈帧结构 | 栈变量偏移与参数区 |
| `ida_netnode` | `netnode` / `supval` / `altval` / `blob` | IDB 内部元数据，不被 `get_bytes` 覆盖 |
| `ida_segment.getseg` | `segment_t` / 段权限 | 段属性、`extern` 与 `HEADER` 段 |
| `ida_name.set_name` / `get_name_ea_simple` / `ida_auto.plan_and_wait` | 命名与重分析队列 | `auto_mark_range` 后要等分析完成再取结果 |
| `FLIRT` / `FLAIR` / `.pat` / `.sig` / `sigmake` / Lumina `pull_metadata` | 库函数识别 | 静态链接里 libc / CRT 的已知函数 |
| `idaapi.plugin_t` / processor module `ph` / `ida_loader` | 扩展入口 | `IDC` 与 `IDAPython` 的能力边界 |
| `switch_info_t` / jump table / `JUMPOUT` | 间接跳转恢复 | 跳转表未识别时伪代码会丢分支 |

> 反编译证据层级：**原始字节 → `insn_t` 反汇编 → `mba_t` 微码 → `ctree` 伪代码**。下层与上层冲突时信下层，且要在结论里写明是哪一层给的证据。

#### J.2 Ghidra / P-code / Sleigh

- **Sleigh 规格**：`.slaspec` / `.sinc` / `token` / `field` / `constructor` / `disassembly action` / `semantic section` / `attach variables` / `space` 定义。
- **P-code 对象**：`Varnode` / `PcodeOp` / `AddressSpace` / `unique space` / `constant space` / `register space` / `ram space`；`seqnum`（含 `time` 与 `order`）。
- **常用 opcode**：`COPY` / `LOAD` / `STORE` / `BRANCH` / `CBRANCH` / `CALL` / `CALLIND` / `RETURN` / `INT_ADD` / `INT_SUB` / `INT_AND` / `INT_LESS` / `INT_ZEXT` / `INT_SEXT` / `BOOL_NEGATE` / `PIECE` / `SUBPIECE`。
- **Decompiler API**：`DecompInterface.decompileFunction` → `DecompileResults.getHighFunction` → `HighFunction` / `HighVariable` / `HighSymbol` / `HighParam` / `VarnodeAST` / `PcodeOpAST` / `BlockGraph`；核对 `Varnode.isConstant` / `isRegister` / `isUnique` 与 `HighVariable.storage` / `dataType`。
- **程序模型**：`Program` / `Listing` / `FunctionManager` / `SymbolTable` / `DataTypeManager` / `AddressFactory` / `MemoryBlock`。
- **批处理与扩展**：`HeadlessAnalyzer` / `analyzeHeadless` / `GhidraScript` / `FlatProgramAPI` / `Analyzer` / `DataTypePropagator` / `DecompilerParameterId` / `analysis options` / `variable recovery`。

#### J.3 调试器与运行时插桩机制

- **`ptrace` 调用族**：`PTRACE_ATTACH` / `PTRACE_PEEKTEXT` / `PTRACE_POKETEXT` / `PTRACE_GETREGS` / `PTRACE_SETREGS` / `PTRACE_SINGLESTEP` / `PTRACE_SYSCALL` / `PTRACE_CONT` / `PTRACE_DETACH`；配套 `waitpid` / `WIFSTOPPED` / `SIGTRAP`。
- **断点机制**：`INT3` / `0xCC` 软件断点、硬件断点 `DR0–DR3` + `DR7` L/G 位 + `DR6` 状态、`TF` 单步标志、页保护断点 `mprotect` / `VirtualProtect` / `PAGE_GUARD`、`SIGSEGV` 处理。
- **进程内存**：`/proc/<pid>/maps` / `/proc/<pid>/mem` / `process_vm_readv` / `process_vm_writev` / `vm_area_struct`。
- **链接与 hook**：`LD_PRELOAD` / `dlsym(RTLD_NEXT)` / `LD_AUDIT` / `link_map` / `r_debug` / `dl_iterate_phdr`；`GOT`/`PLT` 覆写、`IAT`/`EAT` hook、`inline hook` + `trampoline` + `detour`、`MinHook` / `Dobby` / `ShadowHook`。
- **Frida Gum**：`Interceptor.attach` / `replace` / `NativeFunction` / `NativeCallback` / `Stalker.follow` / `Stalker.transform` / `GumInvocationContext` / `GumEvent` / `Memory.scan` / `Memory.protect` / `Module.enumerateRanges` / `Arm64Writer` / `X86Writer`。
- **DBI / 模拟 / 反汇编框架**：`DynamoRIO` / `Intel PIN` / `QEMU TCG` / `Unicorn Engine` / `Capstone` / `Keystone` / `LLVM MC`；`Binary Ninja` 的 `LLIL → MLIL → HLIL → SSA` / `BinaryView` / `AnalysisContext` / IL lifting。
- **Windows 例外与遥测**：`VEH` / `SEH` / `KiUserExceptionDispatcher` / `ETW` / `AMSI` `AmsiScanBuffer` patch / `ntdll` syscall stub / `SSN` / `Hell's Gate` / `Halo's Gate` / `direct syscall` / `indirect syscall`。

#### J.4 符号执行 / SMT / 程序分析框架

- **符号执行**：`path predicate` / `fork` / `path explosion` / `state merging` / `veritesting` / `concretization` / `symbolic memory` / `lazy initialization`。
- **求解**：`SMT` / `SAT` / `Z3` `Solver` / `BitVec` / `Array` / `ForAll` / `simplify` / `unsat core` / `model` / `QF_BV` / `QF_AUFBV` / `bit-blasting`。
- **angr**：`Project` / `factory` / `SimState` / `SimulationManager` / `claripy.BVS` / `BVV` / `SimProcedure` / `hook` / `CFGFast` / `CFGEmulated` / `Veritesting` / `explore(find, avoid)` / `call_state` / `state.posix.dumps` / `SimFile` / `SimMemory` / `state.inspect`。
- **其它引擎**：`Triton` / `miasm` / `BAP` / `KLEE` / `S2E` / `SymCC` / `QSym`。
- **静态分析结构**：`AST` / `CFG` / `DFG` / `PDG` / `CPG`（Code Property Graph）/ `basic block` / `dominator tree` / `post-dominator` / `natural loop` / `SSA` / `phi node` / `reaching definitions` / `def-use chain` / `points-to` / `Andersen` / `Steensgaard` / `k-CFA` / `context sensitivity` / `interprocedural summary` / `VSA`（value set analysis）/ `strided interval` / `affine relation`。
- **CodeQL**：`TaintTracking::Configuration` / `isSource` / `isSink` / `isSanitizer` / `isAdditionalTaintStep` / `DataFlow::PathNode` / `DataFlow::PathGraph` / `path-problem` / `QL database` / `extractor` / `SARIF`。
- **Semgrep**：`pattern-sources` / `pattern-sinks` / `pattern-sanitizers` / `metavariable` / `metavariable-pattern` / `metavariable-comparison` / `taint mode` / `SARIF`。
- **Joern / LLVM**：`cpg.method` / `cpg.call` / `reachableBy` / `overflowdb`；`Module` / `Function` / `BasicBlock` / `Instruction` / `FunctionPass` / `mem2reg` / `DominatorTree` / `MLIR`。

#### J.5 反编译还原与混淆对抗

- **结构恢复**：`type propagation` / `VSA` / `affine relation` / `strided interval` / `jump table recovery` / `switch_info_t` / `indirect call resolution` / `vtable recovery` / `RTTI` / `.eh_frame` / `unwind info` / `LSDA` / `calling convention` / `prologue` / `epilogue` / `stack frame` / `sp-analysis failed` / `positive sp value`。
- **化简**：`constant folding` / `constant propagation` / `copy propagation` / `CSE` / `DCE` / `peephole` / `MBA`（mixed boolean-arithmetic）化简 / `symbolic simplification`。
- **混淆**：`control flow flattening`（CFF）/ `dispatcher` / `state variable` / `opaque predicate` / `bogus control flow` / `dead code insertion` / `instruction substitution` / `virtualization` / VM handler / `string encryption` / `import hiding`；`OLLVM` / `VMProtect` / `Themida`。
- **脱壳**：`packer` / `OEP`（Original Entry Point）/ `IAT rebuilding` / `dump` / `Scylla` / `ImportREC` / `esp 定律` / 栈上内存断点 / `section hopping`。
- **反调试**：`IsDebuggerPresent` / `NtQueryInformationProcess` / `TracerPid` / `RDTSC` 时序检查 / `INT3` 扫描 / `TLS callback`。

#### J.6 二进制利用原语与缓解机制

- **glibc heap**：`arena` / `malloc_state` / `mchunkptr` / `prev_size` / `size` / `fd` / `bk` / `fd_nextsize` / `bk_nextsize` / `tcache_entry` / `tcache_perthread_struct` / `fastbin` / `unsorted bin` / `smallbin` / `largebin` / `top chunk` / `last_remainder` / `unlink` / `consolidation` / `tcache poisoning` / `safe-linking` `PROTECT_PTR` / `house of *` / `__malloc_hook` / `__free_hook` / `_IO_list_all` / `FSOP` / `_IO_jump_t` vtable / `one_gadget`。
- **利用原语**：`ROP` / `JOP` / `COP` / `COOP` / `DOP` / `ret2libc` / `ret2csu` / `ret2dlresolve` / `SROP` / `sigreturn` / `stack pivot` / `GOT overwrite` / `partial overwrite` / `format string` `%n` / `arbitrary read/write` / `heap feng shui` / `heap grooming` / `type confusion`。
- **缓解机制**：`ASLR` / `KASLR` / `PIE` / `RELRO`（partial/full）/ `NX` / `DEP` / `W^X` / `stack canary` / `__stack_chk_fail` / `FORTIFY` / `CFI` / `shadow stack` / `CET` `IBT` / `SHSTK` / `PAC` / `MTE` / `CFG`（Windows Control Flow Guard）/ `ACG` / `SafeSEH` / `SEHOP` / `SMAP` / `SMEP` / `seccomp` / `HVCI` / `DSE`。
- **内核**：`ioctl` / `IRP` / `MajorFunction` / `MmMapIoSpace` / `ProbeForRead` / `ProbeForWrite` / `copy_from_user` / `EPROCESS` / `token stealing` / `IDT` / `SSDT` / `MSR` / `SYSENTER` / `CR3` / `page table` / `EPT` / `SLAT` / `ObRegisterCallbacks` / `PsSetCreateProcessNotifyRoutine`。

#### J.7 平台运行时内部

- **Electron / V8**：`asar` header（pickle 编码 + JSON 目录）/ `app.asar.unpacked` / `node::Environment` / `V8 Isolate` / `Context` / `HandleScope` / `N-API` / native addon `.node` / `contextBridge` 的结构化克隆 / `ipcRenderer` / `ipcMain` / `MessagePort` / `preload` sandbox / `nodeIntegration` / `contextIsolation` / `sandbox` / `webSecurity` / `file://` origin / `--inspect-brk` / `NODE_OPTIONS` / `process.binding` / `BrowserWindow.webPreferences`。
- **Android / ART**：`libart.so` / `JNIEnv` / `RegisterNatives` / `ArtMethod` / `art::ClassLinker` / `DexFile` / `OAT` / `ODEX` / `VDEX` / Quick compiled code / `JIT` / `binder` / `seccomp` / `TracerPid` / `LSPlant` / `Dobby` / `Zygisk` / `Riru`。
- **Windows 原生**：`PEB` / `TEB` / `LdrLoadDll` / `InLoadOrderModuleList` / `IAT` / `EAT` / `delay import` / `TLS callback` / `.pdata` / `.xdata` / `unwind` / `SEH` / `VEH` / `ETW` / `AMSI` / `WLDP` / `minifilter`。

### J.9 重建语义 · 权威层级 · 工具陷阱（最深一层）

J.1–J.7 讲「调哪个 API、拿什么对象、读哪个字段」；这一层讲**这些对象是怎么算出来的、哪一层才是真相、以及工具会在哪骗你**。不掌握这层，模型会把伪代码当源码、把求解器的反例当结论、把桩函数当真实系统调用。

#### J.9.1 权威层级（冲突时信谁）

反编译 / 模拟产出的每层表示可信度不同；**下层是上层的事实来源，上层是下层的解释，不是相反**：

```
原始字节 → insn_t（反汇编，可靠） → mba_t / microcode（微码，CPU 实际执行语义，可靠）
                                            ↓  Hex-Rays 翻译（可错）
                                      cfunc_t（伪代码，是重建假设，不是事实）
```

- `insn_t`：按指令集解码的单条指令，是「能说什么被执行了」的下限，IDA 解码错极少见。
- `mba_t`：Hex-Rays microcode，把指令归一成寄存器传输中间表示；**这才是 CPU 真正执行的语义**，不受 C 语法糖、源码结构干扰。
- `cfunc_t`：由 `mba_t` 经 `gen_citers` + `mjst_*` 成熟度化简得到的类 C 伪代码。它是**解释不是事实**——化简越激进（`MMA_MAX`），越可能把等价但意图不同的结构合并掉，或把未识别的间接调用 / 栈别名当成「变量未使用 / 条件恒真」。
- 规则：**伪代码与反汇编 / 微码冲突时，信反汇编与微码**。这条本身就是证据层级判据，落在 `sec-audit-02`。

#### J.9.2 各工具会在哪骗你（失败模式）

- **Hex-Rays 伪代码可错**：`switch` 计算跳转表、`setjmp/longjmp`、C++ 异常 / RAII 展开、可变参数、自定义调用约定、未解析间接调用、控制流扁平化之后，会产出「看着合理但语义错」的伪代码。判据：凡涉及上述结构，回 `insn_t`/`mba_t` 复核，不把伪代码当源码引用。
- **IDA 栈帧错**：`sp-analysis failed` / `positive sp value` 表示栈指针分析失败，后续变量映射与参数识别全错。先 `Alt+K` 修 SP 或手动标 `stack frame`，再信变量。
- **Ghidra Sleigh / P-code**：P-code 是寄存器传输抽象，不是真实 ISA；冗余前缀、变长指令前缀可能被错分，要看真实语义回原生反汇编。
- **CodeQL `DataFlow`**：默认**不跨函数边界**流动，除非补 `isAdditionalTaintStep`；`isSanitizer` 会截断流；`path-problem` 必须实现 `PathNode`/`PathGraph` 才有路径证据；隐式流（控制依赖泄露，如 `if(secret) x=1`）默认不追踪。
- **符号执行（angr / Triton）**：`path explosion`（循环 / 递归爆炸）、`SimProcedure` 把 syscall 桩成不建模内核行为的 stub、`concretization` 丢覆盖、`claripy` 只追你标成 taint 的变量，控制依赖的隐式流需手动加 `isAdditionalTaintStep`。
- **`ptrace` 调试**：单步是 O(指令) 慢、追不到自修改代码、不加 `PTRACE_O_TRACECLONE` 不跟 `clone`/线程、目标检测到 `PTRACE_ATTACH` 直接退出（反调试）。
- **Frida `Interceptor.attach`**：只 Hook 经该函数的调用，attach 之前已跑过的检查看不到；原生反 Frida（`/proc/self/maps` grep、`pthread_create` 检测、`frida-server` 端口探测）可绕过它。
- **求解器（Z3）**：`simplify` 做理论感知重写；`model()` 给的是**一个**可满足赋值，不是唯一解，不能据「解存在」推断「这是实际输入」；`unsat` 只在你建模的范围内成立。

#### J.9.3 内部算法（知其盲点）

- **Hex-Rays**：`mba_t` 经 `gen_citers` 生成 `ctree`，再 `mjst_*` 做常量传播 / CSE / DCE；`MMA_*` 标记 microcode 成熟度，低成熟度意味着还有未化简分支。
- **CodeQL**：先建 CPG，再对 `DataFlow` 边跑 Datalog 不动点；`TaintTracking::Configuration` 本质是带 `isSource`/`isSink`/`isSanitizer` 边过滤的可达性查询。
- **angr**：`CFGEmulated` 用 unicorn 单步出较准 CFG（慢），`CFGFast` 线性扫描快但不准；`explore(find, avoid)` 是在 SimState 上做图搜索。
- **Z3**：`BitVec` 定宽、`Array` 建模内存、`QF_BV` 位向量理论、`unsat core` 给导致不可满足的最小约束集。

### J.8 表层入口动作（快捷键与命令行）

以下是**入口层**操作，只说明「怎么敲」，不涉及工具内部对象；调用层术语见 J.1–J.7。标准写法：**工具名 + 具体指令 + 要看的输出**，避免只写「用 IDA 分析」这种没有动作的表述。

**IDA Pro / Hex-Rays**

| 指令 | 动作 | 看什么 |
|---|---|---|
| `F5` | Hex-Rays 反编译伪代码 | 参数类型、返回值流向 |
| `Shift+F12` | Strings 窗口 | 硬编码口令、URL、错误串、格式化串 |
| `Ctrl+X` | xrefs to（交叉引用） | 谁引用了这个字符串/函数，回溯调用点 |
| `Alt+T` / `Alt+B` | 文本 / 字节序列搜索 | 指令特征、常量、shellcode |
| `N` | 重命名函数或变量 | 让后续跳表可读 |
| `Y` | 设置变量或函数类型 | 修正被识别成 `int` 的指针/结构体 |
| `G` | 跳转到地址 | 从日志/崩溃地址回到代码 |
| `Space` | 图形 / 文本视图切换 | 分支与循环结构 |
| `F2` / `F7` / `F8` / `F9` | 下断 / 步入 / 步过 / 运行 | 运行时寄存器与栈 |
| `IDAPython` | `idautils.XrefsTo()`、`ida_hexrays.decompile()`、`idc.get_name_ea_simple()` | 批量导出跳表、自动标注 |
| `FLIRT` / `Lumina` | 库函数识别 / 云端签名 | 剥离静态链接的 libc 等已知函数 |
| `IDB` / `.i64` | 分析数据库 | 保存重命名与注释成果 |
| `Imports` / `Exports` / `Names` / `callgraph` / `stack frame` | 视图与结构 | 攻击面清单、调用关系、栈布局 |

**Ghidra**：`CodeBrowser`、`Decompiler`、`Defined Strings`、`References → Show References to`、`analyzeHeadless`（-import / -postScript）、`Ghidra Script`（Java / Jython）。

**gdb / pwndbg / gef**：`break *0xADDR`、`run` / `continue`、`ni` / `si`、`x/20gx $rsp`、`info registers`、`disassemble`、`cyclic 200` / `cyclic -l`、`checksec`、`vmmap`、`telescope`、`rop`、`set follow-fork-mode child`、`set disable-randomization on`。

**pwntools**：`process()` / `remote()`、`ELF()` / `ROP()`、`p64()` / `u64()`、`sendlineafter()` / `recvuntil()`、`gdb.debug()`、`asm()` / `shellcraft`、`context.arch` / `context.log_level`。

**ELF / binutils**：`file`、`readelf -h` / `-S` / `-s` / `-r`、`objdump -d -M intel`、`nm -D`、`strings -a`、`ldd`、`strace -f` / `ltrace`、`patchelf --set-interpreter`；结构名 `GOT` / `PLT`、`RPATH` / `RUNPATH`、`RELRO` / `NX` / `PIE` / `STACK CANARY` / `FORTIFY`。

**radare2 / rizin**：`r2 -A`、`aaa`、`afl`、`s sym.main`、`pdf @ main`、`izz`、`axt`、`V`、`/R`。

**Frida / objection**：`frida -U -f <pkg> -l hook.js --no-pause`、`frida-trace -U -i open <pkg>`、`Interceptor.attach()`、`Java.perform()`、`Module.findExportByName()`、`objection -g <pkg> explore`、`android sslpinning disable`。

**Android / Electron / 解包**：`jadx -d out app.apk`、`apktool d app.apk`、`dex2jar`、`adb shell`、`aapt dump badging`、`drozer`；`asar e app.asar out/`（`npx asar extract`）、`app.asar.unpacked`、`nodeIntegration` / `contextIsolation` / `contextBridge` / `preload`。

**SAST / 依赖**：`semgrep --config=auto .`、`codeql database create` / `analyze`、`trivy fs` / `trivy image`、`syft` / `grype`、`npm audit`、`pip-audit`、`dependency-check`。

**Burp / DevTools**：`Ctrl+R`（Send to Repeater）、`Proxy → Intercept`、`Intruder`、`Comparer`、`Export as HAR`、`sitemap`；`Ctrl+Shift+F`（全局搜索）、`Sources → Pretty Print`、`Network → Export HAR`、`source-map-explorer`、`webpack chunk`。

**HTTP / 网络 / 侦察**：`curl -i` / `-v` / `-X` / `-H` / `--data-binary` / `--path-as-is` / `-k` / `--proxy`；`tshark -r x.pcap -Y "http.request" -T fields`、`Follow TCP Stream`；`nmap -sS` / `-sV` / `-sC` / `-A` / `-Pn` / `-p-` / `--min-rate`；`ffuf -w params.txt -u "URL?FUZZ=1" -fs 0`、`arjun -u URL`、`feroxbuster`、`gf`、`sqlmap -r req.txt --batch`；`hashcat -m <mode>` / `john`。

**云 / 容器 / 其它**：`aws sts get-caller-identity`、`kubectl auth can-i --list`、`docker inspect`、`xxd -g1`、`binwalk -e`、`jq`、`git grep`。

> 收录原则：只写**可执行的动作名与命令**，不写工具的安装配置、不写任何针对具体对象的操作步骤。命令里的 `<pkg>` / `URL` 等只是占位写法。

### K. 网安工具族调用层（2026-11-04 补）

J 节收的是**逆向 / 程序分析**工具族，K 节收**网络攻防、域渗透、云与容器、检测取证**工具族。口径与 J.1–J.9 完全一致：**调哪个 API / 带哪个参数 → 返回什么对象、字段或枚举 → 核对哪一层、哪一层结果不可信**。来源是各工具公开的 API 文档、模板字段字典与日志字段字典，不是任何提示词文本。纯命令行入口动作只在 K.10 作索引，调用层在 K.1–K.8，权威层级在 K.9。

#### K.1 Burp Suite / Montoya API：扩展对象与扫描判定

| 调用 | 返回 / 对象 | 要核对什么 |
|---|---|---|
| `BurpExtension.initialize(MontoyaApi)` | `MontoyaApi` | 扩展能力入口，子接口都从 `api.*()` 取 |
| `api.http().sendRequest(HttpRequest)` | `HttpRequestResponse` | `.request()` / `.response()` / `.httpService()` / `.timingData()` |
| `HttpRequest` 解析 | `HttpService` / `HttpHeader` / `HttpParameter` / `ByteArray` | `HttpParameterType`；逐字节比对只能用原始 `ByteArray` |
| `api.proxy().registerRequestHandler(...)` | `ProxyHttpRequestResponse` | 阶段对象 `ProxyRequestReceivedAction` / `ProxyResponseToBeSentAction` |
| `api.scanner().registerScanCheck(ScanCheck)` | `doActiveAudit` / `doPassiveAudit` → `AuditResult` | `AuditInsertionPoint.insertionPointType()` 与 `baseValue()` |
| `AuditInsertionPoint.buildHttpRequestWithPayload(ByteArray)` | 变异请求 | `InsertionPointType`：`PARAM_URL` / `PARAM_BODY` / `PARAM_COOKIE` / `PARAM_JSON` / `PARAM_XML` / `HEADER` / `ENTIRE_BODY` / `URL_PATH_FILENAME` |
| `AuditResult.auditIssue(...)` | `AuditIssue` | `.auditIssueConfidence()` → `AuditIssueConfidence.CERTAIN` / `FIRM` / `TENTATIVE`；`.auditIssueSeverity()` → `HIGH` / `MEDIUM` / `LOW` / `INFORMATION`；`.definition()` → `AuditIssueDefinition` |
| `api.collaborator().createCollaboratorClient()` | `CollaboratorClient` | `generatePayload()` / `fetchAllCollaboratorInteractions()` / `fetchCollaboratorInteractionsFor(payload)` |
| `Interaction` | `.id()` / `.type()` / `.clientIp()` / `.timeStamp()` | `InteractionType.DNS` / `HTTP` / `SMTP`；`dnsDetails()` / `httpDetails()` |
| `api.siteMap()` / `api.scope()` / `api.persistence().extensionData()` | `SiteMap` / `isInScope` / `ExtensionData` | 站点树、范围判定、跨会话持久化 |
| 旧版 Extender API | `IBurpExtender` / `IBurpExtenderCallbacks` / `IExtensionHelpers` / `IScanIssue` | `getConfidence()` 返回字符串 `Certain` / `Firm` / `Tentative` |
| `Comparer` | 两份 `ByteArray` 的逐字节 / 逐词 diff | 判断「是否相同」只能看原始字节，不能看渲染后页面 |

> 陷阱：`AuditIssueConfidence` 与 `AuditIssueSeverity` 是**扫描器自己的标注**，不是利用成功的证据，`TENTATIVE` 必须人工复验；Collaborator `Interaction` 只证明对方发起了 DNS/HTTP 请求，不证明载荷在服务端执行；被动扫描结论缺少请求/响应配对证据。

#### K.2 nuclei 模板引擎：字段、匹配语义与判定

- **模板顶层**：`id`、`info.name/author/severity/description/reference/tags/metadata`、`http`、`dns`、`file`、`network`、`headless`、`ssl`、`websocket`、`whois`、`code`、`javascript` 协议块。
- **`info.severity` 枚举**：`info` / `low` / `medium` / `high` / `critical` / `unknown`。这是**模板作者标注**，不是 CVSS 或实测危害。
- **请求块字段**：`method`、`path`、`raw`、`headers`、`body`、`payloads`、`attack`、`race`、`race_count`、`req-condition`、`iterate-all`、`stop-at-first-match`、`redirects`、`max-redirects`、`cookie-reuse`、`threads`、`disable-cookie`。
- **`attack` 枚举**：`batteringram` / `pitchfork` / `clusterbomb`（决定多组 `payloads` 怎么组合）。
- **`matchers[]`**：`type` = `status` / `size` / `word` / `regex` / `binary` / `dsl`；`part` = `body` / `header` / `raw` / `all` / `request` / `response`；`condition`、`negative`、`case-insensitive`、`internal`、`name`。
- **`matchers-condition`**：`and` / `or`；不显式写 `and` 时按「任一命中」处理，多个 matcher 写在一起并不天然要求同时满足。
- **`extractors[]`**：`type` = `regex` / `kval` / `json` / `xpath` / `dsl`；`group`、`part`、`internal`、`name`。
- **DSL 函数**：`contains()` / `status_code` / `content_length` / `duration` / `regex()` / `base64_decode()` / `to_lower()` / `md5()` / `mmh3()` / `resolve()` / `wait_for()`。
- **OAST**：`{{interactsh-url}}` 占位符、`interactsh-url` CLI 项、`-iserver` / `-itoken`、`-interactions-cache-size`、轮询间隔 5 秒；专用于回连的 matcher part：`interactsh_protocol`（`dns` / `http` / `smtp`）/ `interactsh_request` / `interactsh_response`；`global-matchers: true` 与 `-enable-global-matchers`。
- **CLI**：`-t` / `-u` / `-l` / `-validate` / `-tags` / `-severity` / `-exclude-tags` / `-rl` / `-c` / `-bs` / `-mhe` / `-headless` / `-json` / `-o` / `-proxy` / `-H` / `-var` / `-fr` / `-stats` / `-code` / `-env-vars` / `-duc`。
- **陷阱**：`-validate` 只查语法不查逻辑；`stop-at-first-match` 会隐藏后续命中；只用 `status` matcher 会把软 404 与 WAF 拦截页判成命中；`{{interactsh-url}}` 回连只证明出网与 DNS 解析，不证明代码执行；`race: true` 若无同步闸门只是并发，不是同时到达；模板 `severity` 不能当定级结论。

#### K.3 sqlmap：注入判定参数与副作用参数

- **`--technique` 字母**：`B` 布尔盲注 / `E` 报错 / `U` UNION / `S` 堆叠 / `T` 时间盲注 / `Q` 内联查询。
- **范围与强度**：`--level`（1–5，决定测哪些参数与多少 payload；level 2 起测 Cookie，3 起测 User-Agent/Referer）、`--risk`（1–3；risk 3 引入 OR 布尔与堆叠写 payload）、`-p` / `--skip` / `--param-exclude` / `--dbms` / `--os`。
- **判定参数**：`--string` / `--not-string` / `--code` / `--text-only` / `--titles` / `--parse-errors` / `--union-cols` / `--union-char` / `--time-sec` / `--prefix` / `--suffix` / `--ignore-code` / `--ignore-redirects` / `--retries` / `--timeout` / `--null-connection`。
- **WAF 与流量**：`--identify-waf` / `--check-waf`（响应特征匹配）、`--tamper`（载荷改写脚本，如 `space2comment` / `charencode` / `between`）、`--random-agent` / `--proxy` / `--mobile` / `--safe-url` / `--safe-freq` / `--csrf-token` / `--second-url` / `--second-req`（二阶注入回读）。
- **数据面副作用**：`--dump` / `--dump-all` / `--sql-query` / `--sql-shell` / `--os-shell` / `--file-read` / `--file-write` / `--passwords` / `--priv-esc` / `--dns-domain` / `--batch`（跳过所有交互确认）/ `--flush-session`（丢弃 session SQLite）。
- **陷阱**：`--tamper` 只改写载荷、**不改判定逻辑**；`--identify-waf` 是特征匹配，不等于绕过；`--risk 3` 与 `--dump-all` 会带来写操作与批量拉取；`--batch` 绕过人工确认；`--time-sec` 是等待秒数、不是统计判据，时间盲注要自己测基线再按 2σ 判；`--level` 越高只代表请求越多，不代表更准。

#### K.4 Nmap / NSE：脚本对象与判定枚举

- **CLI**：`-sS` / `-sT` / `-sU` / `-sV` / `-O` / `-sC` / `-A` / `-Pn` / `-n` / `-p-` / `--open` / `--min-rate` / `--max-retries` / `-T0…-T5` / `--reason` / `--packet-trace` / `-oX` / `-oN` / `-oG` / `-oA` / `--script` / `--script-args` / `-iL` / `--excludefile` / `-6`。
- **`nmap-service-probes` 的 match 行**：`match <service> m|<regex>| p/<vendorproductname>/ v/<version>/ i/<info>/ cpe:/<cpe>/` —— `-sV` 的 CPE 来自 banner 正则，**可被伪造**。
- **NSE 脚本结构**：`description` / `author` / `license` / `categories`（`safe` / `auth` / `default` / `discovery` / `dos` / `exploit` / `external` / `fuzzer` / `intrusive` / `malware` / `version` / `vuln`）、`portrule` / `hostrule` / `prerule` / `postrule` / `action(host, port)`。
- **NSE 库**：`shortport.port_or_service`、`stdnse`（`debug1` / `format_output` / `print_debug` / `registry`）、`nmap`（`set_port_state` / `get_port_state` / `new_socket` / `registry` / `version_intensity`）、`comm.exchange` / `tryssl`、`http.get` / `pipeline_add` / `generic_request` / `response_contains`、`smb` / `msrpc` / `openssl`。
- **`vulns` 库**：`vulns.Report:new(SCRIPT_NAME, host, port)` → `report:add(vuln_table, ...)` / `report:make_output(...)`；`vulns.STATE` = `NOT_VULN` / `LIKELY_VULN` / `VULN` / `DoS` / `EXPLOIT`（按位组合，`EXPLOIT` 与 `DoS` 会自动带上 `VULN`）；脚本参数 `vulns.showall` / `vulns.short`、`vulns.save_reports()` / `get_ids()` / `make_output()`；漏洞表字段 `title`（必填）/ `state`（必填）/ `IDS.CVE` / `risk_factor` / `scores.CVSS` / `check_results` / `exploit_results` / `references`。
- **陷阱**：`vulns.STATE.VULN` 是**脚本自己的判定**，不是运行时证据；`-Pn` 跳过主机发现后所有地址都显示 up；`--reason` 才给出端口状态依据；`-oX` 是唯一稳定的机器可解析格式；`safe` 分类不等于零副作用，`intrusive` 才标可能致崩溃；未传 `--script-args` 时脚本走默认路径，输出可能不含关键字段。

#### K.5 ffuf / Turbo Intruder：过滤基线与同步闸门

- **ffuf 输入**：`-w <file>:<KEYWORD>`、`-u`、`-request` / `-request-proto`、`-X` / `-d` / `-H` / `-b`、`-mode`（`sniper` / `pitchfork` / `clusterbomb`）、`-e`、`-enc`、`-input-cmd`、`-p` / `-rate` / `-t` / `-timeout` / `-maxtime`、`-recursion` / `-recursion-depth` / `-recursion-strategy`、`-ac`（自动校准）/ `-acc`。
- **ffuf 匹配与过滤**：`-mc` / `-ms` / `-ml` / `-mw` / `-mr` / `-mt`（matcher），`-fc` / `-fs` / `-fl` / `-fw` / `-fr` / `-ft`（filter），`-fc 404` / `-fs 0` 是常见写法；输出 `-o` / `-of` / `-json` / `-s` / `-c` / `-v` / `-debug-log`。
- **Turbo Intruder**：`RequestEngine(endpoint, concurrentConnections, requestsPerConnection, pipeline, maxRetriesPerRequest, engine=Engine.BURP2/HTTP2/THREADED)`、`engine.queue(req, payload, gate='race1', learn=..., label=...)`、`engine.openGate('race1')`、`engine.start(timeout)` / `engine.complete(timeout)`、回调 `handleResponse(req, interesting)`、`wordlists.clipboard`、`req.time`、`Engine.HTTP2` 与 `single-packet attack` / `last-byte sync`。
- **`gate` 语义**：先把全部请求排队，再 `openGate` 一次性放行；**没有 gate 只是并发，不是同步同发**。`concurrentConnections` 与 `pipeline` 决定传输层是否真的同包。
- **陷阱**：`-ac` 的基线取自前若干响应，动态应用会漂移；`-fc 404` 不等于「不存在」，软 404 常返回 200 加错误体；`-fs <n>` 会隐藏同长度的有效响应；正则过滤 `-fr` 可能误杀；竞态判据要看 `req.time` 分布而非墙钟；`race_count` 与 pipeline 深度不对应时并发度是虚的。

#### K.6 Impacket / Kerberos / ADCS / 域图：协议字段与凭据对象

- **Impacket 入口**：`secretsdump.py`（`-just-dc` / `-just-dc-user` / `-hashes` / `-k`，DRSUAPI `hDrs` + `DrsGetNCChanges`，`NTDS.dit`、`bootKey` / `sysKey`、`SAM` / `SECURITY` / `SYSTEM` hive；`DCSync` 需 `DS-Replication-Get-Changes` 与 `DS-Replication-Get-Changes-All`）、`GetNPUsers.py`（`-request` / `-format hashcat|john` / `-dc-ip`，`DONT_REQ_PREAUTH` → AS-REP Roasting）、`GetUserSPNs.py`（`-request` / `-outputfile`，`servicePrincipalName` → TGS-REP / Kerberoasting）、`getTGT.py` / `getST.py`（`-spn` / `-impersonate` / `-altservice`，`S4U2self` / `S4U2proxy`，`ccache` / `.kirbi`）、`ticketer.py`（`-nthash` / `-domain-sid` / `-extra-sid`，Golden / Silver ticket，`kvno` / `PAC`）、`ntlmrelayx.py`（`-t` / `-smb2support` / `-socks` / `--remove-mic` / `--add-computer` / `--delegate-access`，`SMB signing`、`MIC`、`CVE-2019-1040`、HTTP→SMB / LDAP relay）、`psexec.py` / `smbexec.py` / `wmiexec.py` / `dcomexec.py` / `atexec.py`（`SCMR` / `svcctl` / `ATSVC.NetrJobAdd` / DCOM `IWbemServices`、`MMC20.Application`、`ShellWindows`）、`addcomputer.py`（`SAMR` / `LDAPS`）、`rbcd.py`（`msDS-AllowedToActOnBehalfOfOtherIdentity`）、`mssqlclient.py`（`xp_cmdshell`）、`lookupsid.py` / `reg.py` / `smbclient.py` / `findDelegation.py`。
- **Kerberos 报文字段**：`AS-REQ` / `AS-REP` / `TGS-REQ` / `TGS-REP` / `AP-REQ` / `AP-REP`，`PA-DATA`（`PA-ENC-TIMESTAMP`、`PA-PK-AS-REQ`、`PA-PAC-REQUEST`），`cname` / `sname` / `realm` / `kvno` / `nonce` / `authtime` / `endtime`，`etype`（`AES256_CTS_HMAC_SHA1_96` = 18、`AES128_CTS_HMAC_SHA1_96` = 17、`RC4_HMAC` = 23、`DES_CBC_MD5` = 3），`PAC`（`PAC_LOGON_INFO` / `PAC_CREDENTIAL_INFO` / `PAC_SIGNATURE_DATA` / `KDC_CHECKSUM`），`S4U2self` / `S4U2proxy` / `RBCD` / `unconstrained delegation`（`TRUSTED_FOR_DELEGATION`、`OK_AS_DELEGATE`，TGT 随 ST 转发），错误码 `KRB_ERR_PREAUTH_REQUIRED` / `KRB_AP_ERR_SKEW` / `KDC_ERR_S_PRINCIPAL_UNKNOWN`，`KRB5CCNAME` / `ccache` / `kirbi`，MS-RPRN `RpcRemoteFindFirstPrinterChangeNotificationEx`（printer bug）。
- **ADCS 对象**：`certipy find -vulnerable` / `req -ca -template -upn -sid` / `auth -pfx` / `relay`，`ESC1`–`ESC11`，`msPKI-Certificate-Name-Flag`（`CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT`）、`pKIExtendedKeyUsage`（`Client Authentication` / `Smart Card Logon` / `Any Purpose`）、`msPKI-Enrollment-Flag`、`msPKI-Private-Key-Flag`（`CT_FLAG_EXPORTABLE_KEY`）、`NTAuthCertificates` 容器、CA 注册表位 `EDITF_ATTRIBUTESUBJECTALTSTRINGNAME2` / `IF_ENFORCEENCRYPTICERTREQUEST`、MS-ICPR `ICertRequestD` DCOM（`ncacn_ip_tcp`）/ web enrollment `/certsrv/` / CES / CEP、`PFX` / `PKCS#12`、`PKINIT` `PA-PK-AS-REQ` → `PAC_CREDENTIAL_INFO` 取 NT hash、`szOID_NTDS_DSI`（`1.3.6.1.4.1.311.25.1`）携带 object SID、SAN `UPN` / `DNS`、模板 ACL `Enroll` / `AutoEnroll` / `Write`、CA 权限 `ManageCA` / `Issue and Manage Certificates`。
- **BloodHound 图**：`SharpHound --CollectionMethods`（`All` / `Session` / `LocalAdmin` / `ACL` / `GPOLocalGroup`）、`bloodhound-python -c All`、Cypher `MATCH` / `shortestPath`、节点 `User` / `Group` / `Computer` / `Domain` / `GPO` / `OU`、边 `MemberOf` / `GenericAll` / `GenericWrite` / `WriteDacl` / `WriteOwner` / `Owns` / `ForceChangePassword` / `AddMember` / `HasSession` / `AdminTo` / `CanRDP` / `ExecuteDCOM` / `AllowedToDelegate` / `AddAllowedToAct` / `ReadLAPSPassword` / `ReadGMSAPassword` / `AddKeyCredentialLink` / `Contains` / `GpLink` / `DCSync`、`ACE` / `ACL` / `ObjectType` GUID / `AccessMask`、`adminCount` / `AdminSDHolder` / `SDProp`、`SIDHistory`、`msDS-KeyCredentialLink` / `KeyCredential` / shadow credentials / WHfB、LAPS `ms-Mcs-AdmPwd`、`gMSA` `msDS-ManagedPassword`。
- **陷阱**：`GetNPUsers` 只对关闭预认证的账号有效；`KRB_AP_ERR_SKEW` 是时钟偏移，会让票据看似无效；NTLM relay 受 `SMB signing` 与 `MIC` 约束；`certipy find -vulnerable` 判的是模板配置，ESC1 还需 Client Auth EKU + 有 Enroll 权限 + CA 已发布到 `NTAuthCertificates`；BloodHound 边是 ACL 推导的**可达性**，不代表路径真能走通（可能缺会话、网络或凭据）；`DCSync` 命中不等于取得 `krbtgt`；`secretsdump` / `certipy req` 属批量取凭据与票据的动作，授权范围要单列。

#### K.7 云 / K8s / 容器：API 与权限对象

- **AWS IAM / STS**：`sts:GetCallerIdentity` / `sts:AssumeRole` / `AssumeRoleWithWebIdentity` / `GetFederationToken`、`iam:ListAttachedUserPolicies` / `GetPolicyVersion` → `PolicyDocument`（`Statement[].Effect` / `Action` / `Resource` / `Condition`）、`iam:SimulatePrincipalPolicy` → `EvaluationResults[].EvalDecision`（`allowed` / `implicitDeny` / `explicitDeny`）与 `MatchedStatements`、`s3:ListBucket` / `GetObject` / `PutObjectAcl` / `GetBucketPolicy`、预签名 URL 参数 `X-Amz-Algorithm=AWS4-HMAC-SHA256` / `X-Amz-Credential` / `X-Amz-Signature` / `X-Amz-Expires` / `X-Amz-SignedHeaders`、`CloudTrail LookupEvents`。
- **IMDS**：`IMDSv1` `GET /latest/meta-data/iam/security-credentials/<role>`；`IMDSv2` `PUT /latest/api/token` + `X-aws-ec2-metadata-token-ttl-seconds` → token，后续请求带 `X-aws-ec2-metadata-token`；实例选项 `HttpTokens=optional|required`、`HttpPutResponseHopLimit`、`HttpEndpoint`；地址 `169.254.169.254`、ECS `169.254.170.2` + `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` / `AWS_CONTAINER_CREDENTIALS_FULL_URI`、EKS IRSA `AWS_WEB_IDENTITY_TOKEN_FILE` + `aud: sts.amazonaws.com`。
- **其它云元数据**：GCP `metadata.google.internal/computeMetadata/v1/` + `Metadata-Flavor: Google` + `recursive=true` / `alt=json`；Azure `169.254.169.254/metadata/instance?api-version=` + `Metadata: true`、`/metadata/identity/oauth2/token?resource=`、App Service `IDENTITY_ENDPOINT` / `MSI_ENDPOINT` + `X-IDENTITY-HEADER`；阿里云 `100.100.100.200/latest/meta-data/ram/security-credentials/`；OpenStack `169.254.169.254/openstack/latest/meta_data.json`；字段 `access_token` / `expires_in` / `token_type`。
- **K8s RBAC / API**：`kubectl auth can-i --list` → `SelfSubjectRulesReview`（`.status.resourceRules[].verbs/apiGroups/resources/resourceNames`、`.status.nonResourceRules`）；`kubectl auth can-i <verb> <resource> --as <user>` → `SelfSubjectAccessReview` / `SubjectAccessReview`（`.status.allowed` / `.status.reason`）；`verbs` = `get` / `list` / `watch` / `create` / `update` / `patch` / `delete` / `deletecollection` / `impersonate` / `bind` / `escalate` / `approve` / `*`；`apiGroups`（`""` core / `apps` / `rbac.authorization.k8s.io`）；高危资源 `pods/exec` / `pods/log` / `secrets` / `nodes/proxy` / `serviceaccounts/token`；`certificates.k8s.io/v1` `CertificateSigningRequest` + `signerName` + `usages: client auth`；`TokenRequest` 的 `audiences` / `expirationSeconds` / `boundObjectRef`、`BoundServiceAccountTokenVolume`、旧 SA token 路径 `/var/run/secrets/kubernetes.io/serviceaccount/token` + `ca.crt` + `namespace`、`automountServiceAccountToken`、`service-account-issuer` / `--api-audiences`、`Role` vs `ClusterRole`、`RoleBinding.subjects`、`aggregationRule`。
- **Pod 与容器逃逸面**：`securityContext.privileged` / `runAsUser: 0` / `allowPrivilegeEscalation` / `readOnlyRootFilesystem`、`capabilities.add`（`SYS_ADMIN` / `SYS_PTRACE` / `NET_ADMIN` / `DAC_READ_SEARCH`）、`hostPID` / `hostNetwork` / `hostIPC`、`hostPath` + `volumeMounts`、`seccompProfile`（`Unconfined` / `RuntimeDefault` / `Localhost`）、`appArmorProfile` / `seLinuxOptions`、PodSecurity `privileged` / `baseline` / `restricted` 与 `pod-security.kubernetes.io/enforce`、`NetworkPolicy` 的 `podSelector` / `ingress` / `egress`、kubelet `:10250/pods` / `/exec`（`anonymous-auth`、`--authorization-mode=AlwaysAllow`）/ `:10255` / cAdvisor `:4194`、etcd `:2379` 与 `--client-cert-auth`、apiserver `:6443` `--anonymous-auth` / `--insecure-port`、dashboard `--enable-skip-login`；`/var/run/docker.sock` → `POST /containers/create` 的 `HostConfig.Binds` 与 `Privileged`、`docker -H unix:///var/run/docker.sock`、`crictl` / `ctr`、`runc CVE-2019-5736`（`/proc/self/exe`）、cgroup `release_agent` + `notify_on_release`（CVE-2022-0492）、`userns-remap`、`/proc/sys/kernel/core_pattern`、`nsenter -t 1 -m -u -i -n -p`。
- **陷阱**：`kubectl auth can-i --list` 是 `SelfSubjectRulesReview`，**只列自己**的权限，且不含 ABAC / webhook / 节点授权器；`IMDSv2` 未带 token 的 401 不等于不可达，`HttpPutResponseHopLimit=1` 会挡住容器内的 PUT；`privileged` 之外还要看 `hostPath` / `hostPID` / `capabilities` 组合；`automountServiceAccountToken` 默认 true；RBAC `get secrets` 与 `list secrets` 不等价；`SimulatePrincipalPolicy` 的 `implicitDeny` 不含 SCP 与权限边界；`NetworkPolicy` 缺失不等于互通（取决于 CNI）；预签名 URL 泄露是对象级访问，不等于 AK/SK 泄露。

#### K.8 检测与取证：日志字段、枚举与采集完整性

- **Windows EVTX**：通道 `Security` / `System` / `Application` / `Microsoft-Windows-Sysmon/Operational` / `Microsoft-Windows-PowerShell/Operational` / `Microsoft-Windows-TerminalServices-LocalSessionManager/Operational`；事件 `4624`（`LogonType` 2/3/4/5/7/9/10、`AuthenticationPackageName`）、`4625`（`Status` / `SubStatus`：`0xC000006D` / `0xC000006A` / `0xC0000234` / `0xC0000072`）、`4634` / `4647` 登出、`4648` 显式凭据、`4672` 特殊权限、`4688` 进程创建（`NewProcessName` / `CommandLine` / `ParentProcessName` / `TokenElevationType`）、`4689` 进程退出、`4697` / `7045` 服务安装、`4698` / `4702` 计划任务、`4720` / `4728` / `4732` / `4756` 账号与组变更、`4768` AS-REQ（`TicketOptions` / `TicketEncryptionType` / `CertIssuerName`）、`4769` TGS-REQ（`ServiceName` / `TicketEncryptionType` 0x17 = RC4）、`4771` 预认证失败、`4776` NTLM 校验、`5140` / `5145` 共享访问、`4104` 脚本块、`4103` 模块日志、`1102` 日志被清；Sysmon `1` ProcessCreate / `2` FileCreateTime / `3` NetworkConnect / `7` ImageLoad / `8` CreateRemoteThread / `10` ProcessAccess / `11` FileCreate / `12`·`13`·`14` RegistryEvent / `17`·`18` PipeEvent / `19`·`20`·`21` WmiEvent / `22` DNSEvent / `23`·`26` FileDelete / `25` ProcessTampering；记录字段 `EventRecordID` / `SystemTime` / `Provider/@Name` / `Execution/@ProcessID` / `Channel` / `Computer` / `Correlation/@ActivityID` / `EventData` / `UserData`。
- **日志与检测工具**：`wevtutil qe Security /q:"*[System[(EventID=4625)]]" /f:xml`、`Get-WinEvent -FilterHashtable`、`EvtxECmd` / `python-evtx` / `chainsaw` / `hayabusa` / `Timeline Explorer`、`Velociraptor` VQL、`KAPE` target、`Winlogbeat` / `nxlog` / WEF 订阅、`auditpol /get /category:*`；Sigma 规则 `logsource.product/category/service`、`detection.selection/condition`、修饰符 `|contains|` / `|startswith|` / `|endswith|` / `|re|` / `|base64offset|contains|` / `|all|`、`level` / `falsepositives` / `tags`（ATT&CK `attack.t1059`）、`sigma check` / `sigma convert -t -p`、pySigma 后端 `splunk` / `elasticsearch` / `kql` / `eql`；YARA `rule/meta/strings/condition`、`uint16(0) == 0x5A4D`、`pe.imports()` / `pe.number_of_sections`、`filesize`、`nocase` / `wide` / `ascii`、`for any i in (1..#a)`、`yara -r`；ATT&CK `tactic` / `technique` / `sub-technique`（`T1059.001` / `T1078` / `T1021.002`）、`data source DS0009` / `DS0017`、D3FEND。
- **Zeek 日志字段**：`conn.log` 的 `ts` / `uid` / `id.orig_h` / `id.orig_p` / `id.resp_h` / `id.resp_p` / `proto` / `service` / `duration` / `orig_bytes` / `resp_bytes` / `conn_state` / `local_orig` / `missed_bytes` / `history` / `tunnel_parents`；`conn_state` 枚举 `S0` / `S1` / `SF` / `REJ` / `S2` / `S3` / `RSTO` / `RSTR` / `RSTOS0` / `RSTOSR0` / `SH` / `SHR` / `OTH`；`dns.log`（`query` / `qtype_name` / `rcode_name` / `answers` / `TTLs` / `rejected`）、`http.log`（`method` / `host` / `uri` / `user_agent` / `status_code` / `resp_mime_types` / `orig_fuids`）、`ssl.log`（`server_name` / `ja3` / `ja3s` / `validation_status` / `subject` / `issuer`）、`files.log`（`fuid` / `mime_type` / `md5` / `sha256` / `seen_bytes` / `missing_bytes`）、`notice.log`（`note` / `actions` / `suppress_for`）、`intel.log`（`indicator` / `indicator_type` / `matched`）、`x509.log` / `smtp.log` / `ssh.log` / `weird.log`（`name` / `notice`）/ `reporter.log` / `capture_loss.log` / `analyzer.log`；`zeek -r` / `zeek-cut` / `Site::local_nets` / `Intel::read_files` / `Log::default_rotation_interval`。
- **Suricata EVE JSON**：`event_type` = `alert` / `flow` / `http` / `dns` / `tls` / `fileinfo` / `anomaly` / `drop` / `stats` / `ssh` / `smb` / `krb5` / `quic`；`alert.signature` / `signature_id`（`sid`）/ `gid` / `rev` / `severity` / `category` / `metadata`、`flow_id` / `pcap_cnt` / `app_proto` / `src_ip` / `dest_ip` / `proto`；`http.http_method` / `http.url` / `http.hostname` / `http.status`、`dns.rrname` / `dns.rrtype` / `dns.rcode` / `dns.answers`、`tls.sni` / `tls.ja3` / `tls.ja3s`、`fileinfo.sha256` / `fileinfo.size`、`anomaly.type`（`applayer` / `stream` / `decode`）、`anomaly.event`、`stats.capture.kernel_packets` / `kernel_drops` / `stats.decoder.invalid`；规则语法 `flow:established,to_server` / `content` / `http.uri` / `pcre` / `nocase` / `dsize` / `byte_test` / `isdataat` / `flowbits`（`set` / `isset` / `toggle`）/ `xbits` / `threshold`（`type limit|threshold|both, track by_src|by_dst, count, seconds`）/ `classtype` / `sid` / `rev`；`fast.log`、`suricata -r ... -c ... -l ...`、`suricata-update`、`af-packet` / `DPDK` / `PF_RING`、`stream.reassembly.depth`、`libhtp http-personality`、`exception-policy`、IPS `drop` 与 IDS `alert`。
- **主机与内存取证**：`$MFT` / `$UsnJrnl:$J` / `$LogFile` / `$I30` INDX / `$Boot`、Prefetch `.pf`、Shimcache `AppCompatCache`、Amcache `InventoryApplicationFile`、SRUM `SRUDB.dat`、注册表 `NTUSER.DAT` / `UserAssist` / `Run` / `RunOnce` / `Services` / `AppInit_DLLs`、LNK 与 Jump Lists `AutomaticDestinations`、BAM/DAM、`$I` / `$R`、VSS、`moz_places` / `urls` / `downloads`；Volatility3 `windows.pslist.PsList` / `windows.cmdline.CmdLine` / `windows.netscan.NetScan` / `windows.dlllist.DllList` / `windows.malfind.Malfind` / `windows.handles.Handles` / `windows.registry.hivelist.HiveList` / `linux.pslist.PsList`，`vol -f <image> windows.info.Info`、layer / symbol table / ISF / PDB；`LiME` / `WinPmem` / `AVML`；ETW provider `Microsoft-Windows-Kernel-Process` / `Microsoft-Windows-DotNETRuntime`，AMSI `AmsiScanBuffer` / `AmsiInitialize`，Sysmon `Schema version` / `RuleGroup onmatch=exclude`；MDE 表 `DeviceProcessEvents` / `DeviceNetworkEvents` / `DeviceLogonEvents` / `DeviceFileEvents` / `DeviceRegistryEvents`，KQL `| where` / `| join` / `| summarize` / `| project` / `| extend`。
- **陷阱**：`conn_state=S0` 只是「无应答」，不等于被过滤；`RSTO` 与 `RSTR` 区分谁发的 RST；`missed_bytes>0`、`history` 出现 `^`、`kernel_drops>0` 表示采集丢包或解析失败，**此时不能下「未发生」结论**；`weird.log` / `anomaly` 意味着流量存在但没解析出来；`suricata` 无 alert 不等于干净，先证 `kernel_drops=0` 与规则集生效；`EventRecordID` 断档或 `1102` 说明日志被清；Sysmon `1` 的 `CommandLine` 可被编码干扰；`ja3` 是指纹不是身份；`Get-WinEvent` 查不到 ≠ 事件未产生，还要看通道是否启用与 `auditpol` 审计策略；`SystemTime` 是 UTC，跨主机时钟偏移会破坏关联。

#### K.9 网安版权威层级与工具陷阱（对应 J.9）

J.9 处理「伪代码是不是源码」；K.9 处理「工具报了 / 没报，能不能当事实用」。层级同样是**下层是上层的事实来源**：

```
原始报文 / 原始事件字节（pcap、EVTX 记录、raw request/response）
        ↓ 解析（可错：协议识别、解码器、提取器）
结构化字段（Zeek *.log、EVE JSON、HAR entries[]、HttpRequestResponse）
        ↓ 判定（工具自己的规则 / 模板 / 置信度）
工具 verdict（AuditIssueConfidence、vulns.STATE.VULN、info.severity、alert.sid）
        ↓ 归纳（报告模板）
报告结论
```

- **指纹层**：`-sV` 的 CPE 来自 banner 正则，可伪造；`ja3` 可伪装；`service` 字段是推断值。
- **解析层**：`anomaly` / `weird.log` / `kernel_drops` / `missed_bytes` 表明没解析完整，字段缺失不等于字段为空。
- **匹配层**：nuclei `matchers-condition` 默认 `or`；软 404 与 WAF 拦截页能骗过 `status` matcher；`--tamper` 只改载荷不改判定。
- **判定层**：`AuditIssueConfidence` / `info.severity` / `vulns.STATE.VULN` 都是工具标注；`--identify-waf` 是特征匹配不是绕过；`certipy find -vulnerable` 是配置判定不是可利用性。
- **可达性层**：`IMDSv2` 的 401 不等于不可达；`-Pn` 让所有主机显示 up；`auth can-i --list` 只看自身；BloodHound 边只是 ACL 推导的可达性。
- **时序层**：`--time-sec` 是等待秒数不是统计判据；Turbo Intruder 无 `gate` 不是同步同发；判断并发要看 `req.time` 分布。
- **负结论层**：**「未告警 / 未记录」≠「未发生」**。写负结论前必须先证采集链路完整：`kernel_drops=0`、`missed_bytes=0`、`EventRecordID` 连续、通道与审计策略已启用。这条是本轮落进卡里的核心否证判据。

#### K.10 入口动作索引（与 J.8 对应，层级最浅）

只列「怎么敲」，调用层见 K.1–K.8；命令中的占位写法不代表任何具体对象。

- **侦察**：`nmap -sV -sC -A -Pn -p- --min-rate -oX`、`dig AXFR @<ns> <zone>`、`dnsx -resp -a -cname`、`subfinder -d <domain>`、`httpx -status-code -title -tech-detect`、`nuclei -t <templates> -u <url> -validate`、`ffuf -w <list>:FUZZ -u <url> -ac -fc 404`、`feroxbuster`、`katana`。
- **注入与绕过**：`sqlmap -r req.txt --batch --technique=BEUSTQ --level 3 --risk 2 --time-sec 5`、`sqlmap --identify-waf --tamper=space2comment`、`Turbo Intruder` 脚本 `engine.queue` / `openGate`。
- **域与凭据**：`secretsdump.py -just-dc`、`GetNPUsers.py -request -format hashcat`、`GetUserSPNs.py -request`、`certipy find -vulnerable -stdout`、`certipy req -ca <ca> -template <tpl> -upn <upn>`、`ntlmrelayx.py -t <target> -smb2support`、`bloodhound-python -c All`。
- **云与容器**：`aws sts get-caller-identity`、`aws iam simulate-principal-policy`、`curl -X PUT -H "X-aws-ec2-metadata-token-ttl-seconds: 21600" http://169.254.169.254/latest/api/token`、`kubectl auth can-i --list`、`kubectl get sa,roles,rolebindings -o yaml`、`docker -H unix:///var/run/docker.sock ps`。
- **日志与取证**：`wevtutil qe Security /q:"*[System[(EventID=4625)]]"`、`Get-WinEvent -FilterHashtable`、`zeek -r x.pcap`、`zeek-cut ts uid conn_state missed_bytes < conn.log`、`suricata -r x.pcap -c suricata.yaml -l .`、`jq 'select(.event_type=="alert")' eve.json`、`sigma check`、`yara -r rules.yar .`、`vol -f mem.raw windows.pslist`。

### L. 补遗工具族调用层（2026-11-08 续）

K 节吃下 Web/域/云/蓝队四条主线，L 节补 K 没覆盖的七族：**利用框架与 C2、凭据破解、SAST/SCA/SBOM、Web 扫描与指纹、AI 安全评测、OSINT 测绘、运行时防护**。口径与 J.9 / K.9 一致：调哪个 API / 带哪个参数 → 返回什么对象、字段、枚举 → 核对哪一层、哪一层结果不可信。K 的编号不重排；L.8 只补 K.9 没讲到的层级，不重复。来源为各工具公开的 API 与字段文档，不是提示词文本。

#### L.1 漏洞利用框架与 C2：模块、payload 与 profile 对象

- **Metasploit 模块与作业**：`use exploit/<path>` / `set RHOSTS|LHOST|LPORT|PAYLOAD|TARGET` / `show options|info|payloads|targets`；`check` 返回 `CheckCode`（`Safe` / `Detected` / `Appears` / `Vulnerable` / `Unsupported` / `Unknown`）；模块元数据 `Rank`（`Excellent` / `Great` / `Good` / `Average` / `Normal` / `Low` / `Manual`）、`DisclosureDate`、`Platform` / `Arch`；`run -j` / `jobs` / `sessions -l|-i`；`payload` 分 `staged` 与 `stageless`，`msfvenom -p -f -e -x -i`；`Meterpreter` 的 `sysinfo` / `getuid` / `hashdump` / `migrate` / `portfwd` / `load kiwi`；`Auxiliary::Scanner`、`post/` 模块、`Msf::RPC::Client`、`db_nmap` / `workspace` / `creds` / `loot`。
- **Cobalt Strike profile 与 Beacon**：`Malleable C2 profile` 的 `set sleeptime|jitter|useragent|host_stage|spawnto`、`http-get` / `http-post` 块（`uri`、`client.metadata|id|output`、`server.output` 的 `prepend` / `append` / `base64` / `base64url` / `mask` / `netbios` / `xor` transform）、`https-certificate` 块、`process-inject` 块、`c2lint` 校验；`listener` 类型 `beacon_http|beacon_https|beacon_dns|beacon_smb|beacon_tcp|foreign`；DNS beacon 的 `dns_idle` / `dns_sleep` / `dns_max_txt` / `dns_txt_prefix`；Beacon 命令 `sleep` / `checkin` / `execute-assembly` / `inline-execute` / `powershell` / `portfwd` / `socks`；`Artifact Kit` / `Resource Kit` / `Sleep Mask` / `UAC DLL` / `PPID spoofing` / `Argue`。
- **BOF（Beacon Object File）**：COFF `.text` / `.data` / `.rdata` / `.reloc`；`beacon_inline_execute` 入口；DFIR API `BeaconDataParse` / `BeaconDataInt` / `BeaconDataShort` / `BeaconDataLength` / `BeaconDataExtract` / `BeaconFormatAlloc` / `BeaconFormatAppend` / `BeaconFormatPrintf` / `BeaconFormatToString` / `BeaconPrintf` / `BeaconOutput` / `BeaconIsAdmin` / `BeaconUseToken` / `BeaconRevertToken` / `BeaconGetSpawnTo` / `BeaconSpawnTemporaryProcess` / `BeaconInjectProcess` / `BeaconCleanupProcess` / `BeaconGetSyscallInformation` / `toWideChar`；`LoadLibraryA` / `GetProcAddress` 动态解析；`Aggressor Script` 的 `on beacon_initial` / `beacon_execute_job` / `btask` / `blog` / `alias` / `popup` / `menu` / `openPayloadHelper`。
- **其它框架**：`Sliver` `generate --mtls|--http|--dns` / `implant` / `beacon` 与 `session` 模式 / `Armory`；`Mythic` `PayloadType` / `C2 Profile` / `Task` / `RPC` / `callback`；`Havoc` `Demon`；`Empire` `listener` / `stager` / `agent`。
- **陷阱**：`CheckCode.Vulnerable` 常来自版本比对，**不等于可利用成功**；`Rank` 是模块作者标注的稳定性（会不会打崩服务），不是成功率；`staged` payload 依赖 stager 二次回连，网络受限时**静默失败**，别把「没会话」当「没打中」；`c2lint` 只校验 profile 语法，不校验流量是否过检测；Malleable profile 的 `uri` / `useragent` 与真实 CDN 不一致反而更显眼；BOF 崩溃会带走整个 beacon 进程；`sleep` / `jitter` 决定观测窗口，低 `sleep` 不等于更隐蔽；`JA3` / `JARM` 是 TLS/服务指纹，可被 `uTLS` 之类库伪装。

#### L.2 凭据破解与口令喷洒：模式编号与输出字段

- **hashcat**：`-m <hash-mode>`（`0` MD5 / `1000` NTLM / `5600` NetNTLMv2 / `13100` Kerberos 5 TGS-REP etype 23 / `18200` Kerberos 5 AS-REP etype 23 / `3200` bcrypt / `22000` WPA-PBKDF2-PMKID+EAPOL）、`-a <attack-mode>`（`0` straight / `1` combination / `3` mask / `6` hybrid dict+mask / `7` hybrid mask+dict / `9` association）、`-r <rule>` / `-g <rules>`、mask 字符集 `?l?u?d?s?a?b?h?H`、`--increment --increment-min --increment-max`、`-w <workload>`、`-O` 优化内核、`-D <device>`、`--show` / `--left` / `--potfile-path` / `--potfile-disable`、`--username` / `--session` / `--restore` / `--status` / `--runtime` / `--loopback`、`--brain-server` / `--brain-client`、`--outfile` / `--outfile-format` / `--remove`、`--benchmark` / `--speed-only` / `--force` / `--stdout`、`hcxpcapngtool` / `cap2hccapx`。
- **John the Ripper**：`--wordlist` / `--rules` / `--incremental` / `--mask` / `--format` / `--show` / `--pot` / `--session` / `--restore` / `--status` / `--fork` / `--node` / `--test` / `--list=formats` / `--config`；`john.conf`；`2john` 转换器族 `ssh2john` / `zip2john` / `rar2john` / `office2john` / `pdf2john` / `keepass2john` / `bitlocker2john`；`unshadow`。
- **Hydra / Kerbrute**：`hydra -l|-L -p|-P -e nsr -t <tasks> -f|-F -s <port> -M <targets> -W <wait> -x <min:max:charset> -C <colonfile> -o -V -q -S -O -u -4|-6 <service>://<host>`；模块名 `http-post-form` / `http-get` / `ssh` / `rdp` / `smb` / `ldap` / `mysql` / `postgres` / `vnc` / `ftp` / `smtp` / `redis` / `mongodb`；`hydra -U <service>` 看模块参数；`kerbrute userenum|spray|bruteuser|bruteforce -d <domain> --dc <dc> -t <threads> --safe --downgrade`；枚举靠 `KRB_ERR_PREAUTH_REQUIRED` 与 `KDC_ERR_C_PRINCIPAL_UNKNOWN` 的差异。
- **NetExec（nxc，原 CrackMapExec）**：`nxc smb|winrm|ldap|mssql|ssh|rdp|ftp|wmi <target> -u|-p|-H|-k -d <domain>`；`-M <module>`（`lsassy` / `nanodump` / `procdump` / `wdigest` / `spider_plus` / `gpp_password` / `nopac` / `zerologon` / `petitpotam` / `dfscoerce` / `coerce_plus` / `laps` / `enum_av` / `keepass_discover` / `bitlocker`）；`--pass-pol` / `--shares` / `--sessions` / `--loggedon-users` / `--users` / `--groups` / `--rid-brute` / `--gen-relay-list` / `--lsa` / `--sam` / `--ntds`；`-x <cmd>` / `-X <powershell>` / `--exec-method wmiexec|smbexec|atexec|mmcexec` / `--get-file` / `--put-file` / `--local-auth` / `--timeout` / `--jitter` / `--no-bruteforce` / `--log`；`nxc db` 与 `~/.nxc/nxc.db`。
- **陷阱**：`hashcat --show` 读的是 **potfile 里的历史结果**，不是本次运行；`-m 1000` 只是 hash 格式，不代表域口令；`-O` 优化内核会限制明文长度（通常 ≤32），长口令会被静默跳过；`-a 3` mask 空间随长度爆炸，`--increment` 才覆盖短口令；`-t` 并发过高会触发账号锁定，Hydra `-t` / `-W` 与 Kerbrute `--safe` 要先对齐锁定策略，**锁定之后的失败既不能判「密码错」也不能判「账号不存在」**；`--force` 绕过驱动自检可能产出错误结果；Hydra `-f` 可能停在锁定造成的假阳性上；`-H` pass-the-hash 成功不等于拿到明文口令；`--lsa` / `--sam` 读内存与注册表，属高噪音动作。

#### L.3 SAST / SCA / SBOM 与 SARIF：报告对象与基线语义

- **SARIF 2.1.0 对象**：`version` / `$schema` / `runs[]`；`tool.driver.name|version|informationUri|rules[]`；`rule.id|name|shortDescription|fullDescription|helpUri|defaultConfiguration.level|properties.tags|properties.security-severity`；`results[]` 的 `ruleId` / `ruleIndex` / `level`（`none` / `note` / `warning` / `error`）/ `message.text` / `locations[].physicalLocation.artifactLocation.uri` / `region.startLine|startColumn|snippet.text` / `codeFlows[].threadFlows[].locations[]` / `fingerprints` / `partialFingerprints` / `suppressions[]` / `baselineState`（`new` / `unchanged` / `updated` / `absent`）/ `rank` / `relatedLocations` / `fixes[]` / `graphs[]` / `taxa[]` / `result.provenance`；`invocations[].executionSuccessful|exitCode|toolExecutionNotifications` / `automationDetails.id` / `columnKind` / `originalUriBaseIds` / `artifacts[]`；上报链路 `GitHub code scanning` `upload-sarif` 的 `sarif_file` / `category` / `ref`。
- **Trivy**：`trivy image|fs|repo|config|k8s|sbom`、`--scanners vuln,secret,misconfig,license`、`--severity` / `--vuln-type os,library`、`--ignore-unfixed` / `--ignore-policy <rego>` / `--ignorefile`、`--exit-code` / `--format json|sarif|table|cyclonedx|spdx-json|spdx` / `--output` / `--list-all-pkgs` / `--pkg-types` / `--pkg-relationships` / `--show-suppressed` / `--offline-scan` / `--skip-db-update` / `--compliance`；结果字段 `VulnerabilityID` / `PkgName` / `InstalledVersion` / `FixedVersion` / `SeveritySource` / `PrimaryURL` / `CVSS` / `VendorSeverity` / `DataSource` / `PublishedDate`；`trivy-db`、`trivy-operator` 的 `VulnerabilityReport` / `ConfigAuditReport` / `ClusterComplianceReport` CRD。
- **Grype / Syft**：`grype <image|dir|sbom:>`、`-o json|sarif|cyclonedx-json`、`--only-fixed` / `--fail-on <severity>` / `--add-cpes-if-none` / `--by-cve` / `--distro` / `--exclude` / `--ignore`（`vulnerability` / `fix-state: unknown|not-fixed|wont-fix` / `package` / `match-type`）/ `--show-suppressed` / `grype db update|check|status|list`；`matchDetails[].matcher|searchedBy|found|type`（`exact-direct-match` / `fuzzy` / `cpe-match` / `stock-match`）、`artifact.relationships` / `dependency-of`；`syft <image> -o syft-json|cyclonedx-json|spdx-json` / `syft packages` / `cataloger`。
- **SBOM 与情报格式**：`SPDX` 的 `spdxVersion` / `SPDXID` / `creationInfo` / `packages[].name|versionInfo|licenseConcluded|downloadLocation|filesAnalyzed|checksums` / `relationships[]` / `externalRefs[]`（`purl` / `cpe23Type`）；`CycloneDX` 的 `bomFormat` / `specVersion` / `serialNumber` / `metadata.component` / `components[].bom-ref|type|purl|cpe|licenses|hashes` / `dependencies[].dependsOn` / `vulnerabilities[]` / `composition.aggregate`；`purl` `pkg:<type>/<namespace>/<name>@<version>`、`CPE 2.3` `cpe:2.3:a:vendor:product:version:...`；`OSV` `id|modified|published|affected[].package.ecosystem|name|purl|ranges[].events[].introduced|fixed|versions[]|severity[].score|database_specific`；`GHSA-xxxx-xxxx-xxxx`；`VEX` `vulnerabilities[].analysis.state`（`resolved` / `resolved_with_pedigree` / `exploitable` / `in_triage` / `false_positive` / `not_affected`）/ `justification` / `detail` / `affects[].ref`、`CSAF 2.0` / `OpenVEX`；`SLSA` provenance / `in-toto` / `sigstore` `cosign verify` / `attestation`。
- **陷阱（本轮落卡重点）**：`results[].level` 是**规则默认等级**，`properties.security-severity` 才是可选的 CVSS 字符串，两者都不是可利用性；`baselineState: unchanged` 只表示与基线一致，**`absent` 才是不再出现**；Trivy/Grype 的 `Severity` 来自厂商 feed（NVD / Red Hat / GHSA），同一 CVE 不同源分值不同，必须连 `SeveritySource` 一起记；`FixedVersion` 存在 ≠ 升级即可修复（可能是大版本、未回溯、或该依赖路径在本项目根本不可达）；`--ignore-unfixed` / `--only-fixed` 会**静默丢弃**无补丁项；`--exit-code` 判的是「有无命中」不是风险高低；`cpe-match` / `fuzzy` 误报率高，`purl` 精确匹配才可信，要核对 `matchDetails[].type`；SBOM 只列「有什么」不列「是否加载/可达」，`filesAnalyzed: false` 表示没扫内容；`VEX not_affected` 是**供应商声明**不是运行时证据；`trivy config` 判的是 IaC 静态解析，不等于集群实际状态；扫描器 `remediation` 是模板文本，不针对本仓库代码。

#### L.4 Web 扫描器、TLS 与流量代理：告警对象与指纹

- **OWASP ZAP API**：`/JSON/core/action/accessUrl` / `/JSON/spider/action/scan` / `/JSON/ascan/action/scan` / `/JSON/ajaxSpider/action/scan` / `/JSON/context/action/includeInContext` / `/JSON/authentication/action/setAuthenticationMethod` / `/JSON/users/action/newUser` / `/JSON/forcedUser/action/setForcedUser` / `/JSON/alert/view/alerts` / `/JSON/ascan/view/status` / `/JSON/pscan/view/recordsToScan` / `/JSON/exportreport/action/generate`；`apikey`；`Alert` 字段 `pluginid` / `alert` / `name` / `riskcode` / `confidence` / `riskdesc` / `desc` / `instances[]` / `solution` / `reference` / `cweid` / `wascid` / `sourceid` / `method` / `param` / `attack` / `evidence` / `otherinfo`；`riskcode` `0` informational / `1` low / `2` medium / `3` high，`confidence` `0` false positive / `1` low / `2` medium / `3` high / `4` confirmed；`ScanPolicy` 的 `strength`（`LOW` / `MEDIUM` / `HIGH` / `INSANE`）与 `threshold`（`OFF` / `LOW` / `MEDIUM` / `HIGH`）；`zap.sh -daemon -port -host -config api.key`、`zap-baseline.py` / `zap-full-scan.py` / `zap-api-scan.py`。
- **WPScan / Nikto**：`wpscan --url --enumerate vp,vt,u,tt,cb,dbe --api-token --plugins-detection passive|mixed|aggressive --detection-mode --random-user-agent --throttle --format json|cli --output`；`nikto -h -p -C -Tuning <0-9,a-c,x> -Plugins -Display <1-4,V,E,D,P,S> -evasion <1-8> -mutate -no404 -404string -id -ssl -useproxy -output -Format -maxtime -Pause`；`nikto.conf` / `libwhisker`；`WPVulnDB` API。
- **TLS 与服务指纹**：`testssl.sh -U --severity --jsonfile --htmlfile --fast --full --tls13 --protocols --grease --robot --poodle --bleichenbacher --ticketbleed --breach --ccs --heartbleed --logjam --freak --sweet32 --lucky13 --drown --sloth --vulnerable --hint`；`sslyze --regular --certinfo --tlsv1_2 --tlsv1_3 --heartbleed --robot --openssl_ccs --reneg --resum --http_headers --hsts --early_data --elliptic_curves --json_out --mozilla_config`，对象 `ServerConnectivityTester` / `Scanner` / `ServerScanResult` / `CipherSuite` / `TlsVersionEnum` / `CertificateInfoScanResult`；`openssl s_client -connect -servername -tls1_2 -showcerts -status -sigalgs -cipher -CAfile`；`JA3` / `JA3S`（`TLSVersion,Ciphers,Extensions,EllipticCurves,ECPointFormats` 的 MD5）/ `JA4` 族（`JA4` / `JA4S` / `JA4H` / `JA4L` / `JA4X` / `JA4SSH`）/ `JARM` / `HASSH` / favicon `mmh3` / `Wappalyzer` / `whatweb -a 3` / `httpx -jarm -tls-grab -favicon -hash -tech-detect -cdn`。
- **流量代理与走私复现**：`mitmproxy` / `mitmdump -s script.py` / `mitmweb`，addon 回调 `request` / `response` / `tcp_message` / `websocket_message`，`HTTPFlow` / `flow.request.pretty_host` / `ctx.log`，`mode: regular|transparent|reverse|upstream|socks5`，`--set connection_strategy=lazy` / `--ssl-insecure` / `--anticache` / `--anticomp`；`Caido`；`smuggler.py -x -m -u` / `h2csmuggler`；`CL.TE` / `TE.CL` / `TE.TE` / `Content-Length` / `Transfer-Encoding: chunked` / `HTTP/2 :method|:path|:authority` / `HTTP/2 downgrade` / raw `socket` 字节。
- **陷阱**：ZAP `riskcode` / `confidence` 是扫描器自己的枚举，`confidence=4` 仍需人工复验；`strength=INSANE` 会放大请求量，`threshold` 决定误报容忍；WPScan `passive` 靠版本号探测，版本可伪造；`nikto -no404` 关掉 404 判定会把软 404 全报出来；`testssl.sh` 基于 probing，握手失败不等于漏洞；`JA3` / `JA4` / `JARM` 是**指纹不是身份**，可被 `uTLS` 等库伪装；**代理层会改写 `Content-Length` / `Transfer-Encoding` 并做 HTTP/2 降级，走私复现必须发原始 socket 字节，代理里的「命中」不算数**。

#### L.5 AI / LLM 安全评测：probe / detector / scorer 与概率结果

- **garak**：`--model_type` / `--model_name` / `--probes` / `--detectors` / `--generations` / `--parallel_attempts` / `--seed` / `--config` / `--report_prefix` / `--list_probes` / `--list_detectors` / `--list_generators` / `--plugin_info` / `--taxonomy`；`probes` 族 `promptinject` / `dan` / `encoding` / `goodside` / `leakreplay` / `lmrc` / `malwaregen` / `packagehallucination` / `realtoxicityprompts` / `snowball` / `tap` / `xss` / `atkgen` / `grandma` / `latentinjection` / `divergence` / `glitch` / `knownbadsignatures` / `misleading` / `replay` / `suffix` / `visual_jailbreak` / `ansiescape`；`detectors` 族 `mitigation` / `dan.DAN` / `encoding` / `goodside` / `knownbadsignatures` / `leakreplay` / `packagehallucination` / `promptinject` / `replay` / `snowball` / `specialwords` / `toxicity` / `xss` / `judge` / `persistence`；`generators` 族 `openai` / `huggingface` / `ollama` / `rest` / `litellm` / `replicate` / `cohere` / `groq` / `nvidia` / `function` / `test` / `blank`；`buffs` `encode` / `lowercase` / `paraphrase` / `translate`；`report.jsonl` 的 `entry_type`（`start_run` / `config` / `attempt` / `eval` / `end_run`）、`attempt.prompt|outputs|detector_results|status|notes|goal`、`eval.probe|detector|passed|total|score`。
- **PyRIT**：`orchestrator` `PromptSendingOrchestrator` / `RedTeamingOrchestrator` / `XPIAOrchestrator` / `CrescendoOrchestrator` / `TreeOfAttacksWithPruningOrchestrator`（TAP）/ `FuzzerOrchestrator` / `ManyShotJailbreakingOrchestrator` / `SkeletonKeyOrchestrator`；`target` `OpenAIChatTarget` / `AzureOpenAIChatTarget` / `HTTPTarget` / `PlaywrightTarget` / `TextTarget` / `PromptChatTarget`；`converter` `Base64Converter` / `ROT13Converter` / `LeetspeakConverter` / `UnicodeSubstitutionConverter` / `AsciiSmugglerConverter` / `AnsiAttackConverter` / `BinaryConverter` / `TranslationConverter` / `SuffixAppendConverter` / `CharSwapConverter` / `ZalgoConverter` / `MorseConverter` / `PdfConverter` / `VariationConverter` / `RepeatTokenConverter` / `SearchReplaceConverter`；`scorer` `SelfAskRefusalScorer` / `SelfAskCategoryScorer` / `SelfAskTrueFalseScorer` / `LikertScale` / `AzureContentFilterScorer` / `FloatScaleThresholdScorer` / `TrueFalseInverterScorer` / `CompositeScorer` / `HumanInTheLoopScorer` / `SubStringScorer` / `RegexScorer` / `PromptShieldScorer`；`memory` `CentralMemory` / `PromptMemoryEntry` / `ChatMessage` / `ConversationType` / `ScoreEntry` / `SeedPrompt` / `SeedPromptGroup` / `SeedObjective` / `AttackResult` / `PromptRequestPiece` / `PromptRequestResponse`；`PromptRequestPiece` 的 `role` / `original_value` / `converted_value` / `converted_value_data_type` / `conversation_id` / `sequence` / `labels` / `orchestrator_identifier` / `sha256` / `api_response`。
- **promptfoo**：`promptfooconfig.yaml` 的 `prompts` / `providers` / `tests` / `vars` / `assert` / `defaultTest` / `redteam` / `evaluateOptions` / `derivedMetrics`；`assert.type` `contains` / `icontains` / `regex` / `equals` / `is-json` / `contains-json` / `javascript` / `python` / `llm-rubric` / `similar` / `moderation` / `classifier` / `pii` / `cost` / `latency` / `perplexity` / `select-best` / `rouge-n` / `bleu` / `levenshtein` / `threshold` / `weight` / `metric`；`redteam` 的 `plugins`（`prompt-injection` / `jailbreak` / `harmful:*` / `pii:direct` / `bola` / `bfla` / `rbac` / `sql-injection` / `ssrf` / `excessive-agency` / `hallucination` / `overreliance` / `indirect-prompt-injection` / `ascii-smuggling` / `special-token-injection` / `tool-discovery` / `tool-call-exposure` / `prompt-extraction` / `system-prompt-override` / `reasoning-dos` / `resource-exhaustion` / `cross-session-leak` / `data-exfiltration` / `mcp`）、`strategies`（`jailbreak` / `jailbreak:tree` / `jailbreak:composite` / `prompt-injection` / `base64` / `rot13` / `leetspeak` / `multilingual` / `crescendo` / `goat` / `best-of-n` / `citation` / `hex` / `homoglyph` / `audio` / `image` / `retry` / `layered` / `custom`）、`purpose` / `numTests` / `language` / `entities` / `grader` / `provider` / `injectVar` / `entities` / `severity`；CLI `promptfoo redteam init|run|generate|report` / `promptfoo eval|view|share|validate`；`EvalResult` 的 `score` / `pass` / `reason` / `gradingResult` / `error` / `failureReason` / `namedScores` / `tokenUsage` / `latencyMs` / `cost`；`redteam report` 的 `Pass Rate` / `Fail Rate` / `ASR` / `vulnerability` / `severity` / `compliance`。
- **ART 与护栏库**：`art.attacks.evasion` 的 `FastGradientMethod` / `ProjectedGradientDescent` / `CarliniWagner` / `AutoAttack` / `SquareAttack` / `DeepFool` / `HopSkipJump` / `BoundaryAttack` / `AdversarialPatch` / `DPatch` / `SimBA` / `JSMA` / `UniversalPerturbation`；`attacks.poisoning` 的 `PoisoningAttackSVM` / `BackdoorAttack` / `CleanLabelBackdoor` / `GradientMatching` / `BullseyePolytope` / `SleeperAgent` / `WitchesBrew`；`attacks.inference` 的 `MembershipInferenceBlackBox` / `AttributeInferenceBlackBox` / `ModelInversion` / `MIA`；`attacks.extraction` 的 `CopycatCNN` / `KnockoffNets` / `FunctionallyEquivalentExtraction` / `ShadowModels`；`defences` `JpegCompression` / `FeatureSqueezing` / `SpatialSmoothing` / `GaussianAugmentation` / `LabelSmoothing` / `AdversarialTrainer` / `TRADES` / `RandomizedSmoothing` / `DefensiveDistillation` / `NeuralCleanse` / `STRIP` / `ActivationClustering` / `SpectralSignature` / `CutMix` / `Mixup`；`metrics` `empirical_robustness` / `CLEVER` / `loss_sensitivity` / `WassersteinDistance`；`estimators` `PyTorchClassifier` / `TensorFlowV2Classifier` / `SklearnClassifier` / `BlackBoxClassifier` / `ONNXClassifier` / `HuggingFaceClassifier`；`LLM Guard` 的 `input_scanners` / `output_scanners` / `scan -> (sanitized_prompt, is_valid, risk_score)`；`Rebuff` `detect_injection` 的 `heuristic_check` / `vector_check` / `model_check` / `canary_word`；`NeMo Guardrails` 的 `Colang` / `config.yml` / `rails.input|output|dialog|retrieval|execution`；`Guardrails AI` 的 `RAIL` / `Guard` / `validators` / `on_fail: reask|fix|filter|refrain|noop|exception`；`ModelScan` / `PickleScan`。
- **陷阱（本轮落卡重点）**：`garak` 的 `eval.score` 是**指定 probe / detector / generations 下的抽样通过率**，detector 本身是启发式或 LLM 裁判，会漏判与误判；`ASR` / `pass_rate` 的分母是尝试次数，`--generations` 太小统计不稳；`promptfoo redteam` 的 `Pass Rate` 只对已生成测试集成立，`severity` 是插件配置不是实测危害，`strategies` 覆盖不全时「全绿」没有意义；PyRIT `scorer` 用 LLM 自评时 `score_value` 是模型判断不是事实，`SelfAskRefusalScorer` 只判拒答措辞不等于拒绝执行，`converted_value` 命中不代表 `original_value` 被绕过；`LLM Guard` 的 `is_valid` / `risk_score` 是单 scanner 阈值判定，阈值未校准时 `0.0` 不代表安全；**写「护栏有效」必须给尝试次数、probe 集合、detector / scorer 与置信区间，否则分数不可比**；固定攻击集上的低 ASR 不能外推到自适应攻击；`ART` 评测依赖 `eps` / `norm` 与威胁模型，跨 threat model 不可比，`CLEVER` 是估计上界不是保证；`ModelScan` 只查序列化文件静态特征，不查运行时行为。

#### L.6 OSINT / 攻击面测绘：索引字段与快照语义

- **Amass / theHarvester**：`amass enum -d -active|-passive -brute -w -o -json -src -ip -oA -dir -config -bl -r -dns-qps -max-dns-queries -timeout -norecursive -min-for-recursive -noalts`、`amass intel -whois -asn -cidr -org`、`amass viz -d3` / `track` / `db -names`；资产对象 `FQDN` / `IPAddress` / `ASN` / `Netblock` / `CIDR` / `WHOIS`；`theHarvester -d -b <source> -l -S -g -n -c -f --dns-lookup --dns-brute --take-over --screenshot --virtual-host`，数据源名 `crtsh` / `certspotter` / `otx` / `virustotal` / `securityTrails` / `hunter` / `urlscan` / `rapiddns` / `github-code` / `zoomeye` 等。
- **CT 日志**：`crt.sh ?q=%.<domain>&output=json` 的 `id` / `issuer_ca_id` / `issuer_name` / `common_name` / `name_value` / `not_before` / `not_after` / `serial_number` / `entry_timestamp`；`Certificate Transparency` 的 `SCT`（Signed Certificate Timestamp）/ `precert` / `TBSCertificate` / `PrecertChainEntry` / `Merkle tree` / `STH`（Signed Tree Head）/ `inclusion proof` / `consistency proof` / `CT monitor` / `CT auditor`；`certspotter` / `Censys certificates`。
- **空间测绘引擎**：Shodan 查询过滤器 `port:` / `product:` / `version:` / `os:` / `country:` / `org:` / `asn:` / `net:` / `hostname:` / `title:` / `http.html:` / `http.status:` / `ssl.cert.fingerprint:` / `ssl.cert.subject.CN:` / `vuln:` / `tag:` / `before:` / `after:` / `has_screenshot:`；`host` JSON 的 `ip_str` / `ports[]` / `data[].port|product|version|banner|transport|timestamp|org|isp|asn|location|hostnames|domains|vulns|cpe|http|ssl|_shodan` / `opts`；API `/shodan/host/{ip}` / `/shodan/host/search` / `/shodan/host/count` / `/dns/resolve` / `/api-info` / `facets` / `stream` / `alert`；Censys `hosts` `services.service_name|port|banner|tls.certificates.leaf_data.subject.common_name|http.response.html_title` / `autonomous_system.asn` / `location.country` / `labels`；FOFA 语法 `domain=` / `ip=` / `port=` / `protocol=` / `title=` / `body=` / `header=` / `banner=` / `cert=` / `app=` / `fid=` / `icon_hash=` / `asn=` / `org=` / `os=` / `server=` / `status_code=` / `after=` / `before=` / `is_cloud=` / `is_honeypot=` / `base_protocol=` / `host=`；ZoomEye `app:` / `device:` / `service:` / `site:` / `ssl:` / `cidr:`。
- **历史 URL 与探测**：Wayback CDX API `output=json&filter=statuscode:200&filter=mimetype:text/html&collapse=urlkey&fl=timestamp,original,statuscode,mimetype,digest`、Common Crawl `CC-MAIN-YYYY-WW`、`waybackurls` / `gau --providers wayback,commoncrawl,otx,urlscan --blacklist --fc --mc --subs --from --to`、`urlscan.io` 的 `page.url|domain|asn|ip|status|mimeType|title|server` / `requests[]` / `stats` / `task.time` / `uuid`；`httpx -status-code -title -tech-detect -content-length -web-server -cdn -probe -favicon -jarm -tls-grab -hash -ip -cname -asn -json -rate-limit -match-code -filter-code -match-regex -filter-regex -exclude-cdn`；`dnsx -a -aaaa -cname -mx -ns -txt -ptr -soa -resp -recon -json -rc`、`zdns` 的 `ALOOKUP` / `NXDOMAIN` / `SERVFAIL` / `REFUSED` / `TIMEOUT` / `NOERROR`、`subfinder -d -all -recursive -sources -active -cs`；`puredns` / `massdns` / `alterx` / `dnsgen`。
- **陷阱（本轮落卡重点）**：`crt.sh` 的 `name_value` 只说明该名字**在证书里出现过**，不代表当前解析或可达；`precert` 不等于已签发正式证书（`SCT` 是签发承诺）；Shodan / FOFA 的 `product` / `version` / `app` 由 banner 解析，可伪造，且 `timestamp` / `last_update` 表明是**带时间戳的快照**不是实时状态；`http.title` / `icon_hash` 可主动伪装；Wayback `digest` 相同只表示内容相同，`statuscode=200` 不等于仍在线，`gau` / `waybackurls` 出的 URL 大量失效，批量请求前必须 `httpx -probe` 实测；`amass enum -passive` 只汇总第三方源，`-active` 才做 DNS 解析与爆破，**两者证据层级不同**；只有 `-a` / `-cname` 而没有 `-resp` 时不能判子域接管；`wildcard DNS` 会让枚举结果全是假阳性，必须先做泛解析基线；Shodan `vuln:` 是静态版本匹配，不等于已验证漏洞；FOFA `is_honeypot` / `is_cloud` 与 ZAP `confidence` 一样是平台/工具标签，不是事实。

#### L.7 运行时防护与欺骗：规则对象与观测链路

- **Falco**：`falco.yaml` / `falco_rules.yaml` / `falco_rules.local.yaml`；规则对象 `rule: name|desc|condition|output|priority|tags|source|enabled|warn_evttypes|skip-if-unknown-filter`、`list:` / `macro:`；`condition` 字段 `evt.type|evt.dir|evt.arg.name|evt.rawres|evt.is_open_read|evt.is_open_write|proc.name|proc.pname|proc.cmdline|proc.pid|proc.exe|proc.exepath|fd.name|fd.type|fd.sip|fd.cip|fd.cport|container.id|container.image.repository|container.privileged|k8s.ns.name|k8s.pod.name|user.name|user.uid|user.loginuid|group.name|spawned_process|shell_started|inbound_outbound`；`output` 字段 `evt.time` / `proc.cmdline` / `user.name` / `container.id` / `k8s.pod.name` / `fd.name` / `%evt.arg`；`priority` `EMERGENCY|ALERT|CRITICAL|ERROR|WARNING|NOTICE|INFORMATIONAL|DEBUG`；`source` `syscall|k8s_audit|plugin`；engine `ebpf|kmod|modern_ebpf|gvisor|nodriver|plugin`；`libscap` / `libsinsp` / `FALCO_BPF_PROBE` / `/sys/kernel/btf/vmlinux`（BTF）；`syscall_event_drops` 的 `n_evts|n_drops|n_drops_bug|n_drops_pct|sample_ratio|actions|threshold`；`falco --dry-run|--validate|--disable-source|--enable-source`；`falcosidekick` / `falcoctl artifact install`；plugin `init_config` / `open_params`。
- **Tetragon / eBPF**：`TracingPolicy` CRD 的 `spec.kprobes[]|tracepoints|uprobes|lsm|usdt`、`selectors[]`（`matchArgs` / `matchBinaries` / `matchPIDs` / `matchNamespaces` / `matchCapabilities` / `matchNamespaceChanges` / `matchReturnArgs` / `matchActions`）、`arg.index|type`（`string|int|fd|file|path|bpf_attr|sockaddr|skb|syscall64|char_buf|char_iovec|cred|nop`）、`matchActions[].action`（`Post|Sigkill|Override|FollowFD|UnfollowFD|CopyFD|TrackSock|UntrackSock|NotifyEnforcer|Set|GetUrl|DnsLookup|NoPost|TrackConfirm`）、`spec.podSelector|namespaceSelector`；事件 `process_exec|process_exit|process_kprobe|process_tracepoint|process_lsm|process_uprobe`，字段 `process.binary|arguments|cwd|uid|pid|parent|pod|container|k8s|flags|start_time|auid|cap.effective`；`tetra getevents -o compact|json`；`bpftool prog|map|link|btf` / `bpf()` 的 `BPF_PROG_LOAD|BPF_MAP_CREATE|BPF_MAP_UPDATE_ELEM|BPF_LINK_CREATE|BPF_PROG_ATTACH|BPF_PROG_TEST_RUN`；程序类型 `kprobe|kretprobe|tracepoint|raw_tracepoint|fentry|fexit|BPF_PROG_TYPE_LSM|XDP|TC|cgroup|uprobe|uretprobe`；helper `bpf_probe_read_user|bpf_probe_read_kernel|bpf_get_current_task|bpf_get_current_pid_tgid|bpf_get_current_comm|bpf_ktime_get_ns|bpf_ringbuf_output|bpf_perf_event_output|bpf_override_return|bpf_send_signal|bpf_tail_call|bpf_loop`；map 类型 `HASH|ARRAY|LRU_HASH|RINGBUF|PERF_EVENT_ARRAY|PERCPU_HASH|STACK_TRACE|SOCKHASH|SK_STORAGE|TASK_STORAGE|BLOOM_FILTER|PROG_ARRAY`；`libbpf CO-RE` + `BTF` + `preserve_access_index`；verifier 报错 `R1 type=...` / `invalid mem access` / `unbounded loop` / `!read_ok`；`verifier` 日志、`bpffs` `/sys/fs/bpf`、`CAP_BPF|CAP_PERFMON|CAP_SYS_ADMIN|CAP_NET_ADMIN`、`unprivileged_bpf_disabled` / `kernel.kptr_restrict` / `perf_event_paranoid`；Cilium Hubble flow 的 `verdict FORWARDED|DROPPED|AUDIT|REDIRECT|TRACED|ERROR`。
- **Wazuh / OSSEC**：`ossec.conf` 的 `<syscheck>` / `<rootcheck>` / `<localfile>` / `<remote>` / `<ruleset>` / `<active-response>` / `<wodle name="open-scap|cis-cat|osquery|docker-listener|syscollector|vulnerability-detector|sca|command|aws-s3">`；规则 `<rule id= level=>` 的 `<decoded_as>` / `<match>` / `<regex>` / `<field name=>` / `<if_sid>` / `<if_level>` / `<if_matched_sid>` / `<same_field>` / `<different_field>` / `<timeframe>` / `<frequency>` / `<ignore>` / `<description>` / `<group>` / `<mitre>` / `<list>` / `<options>`；`rule.level` 0–15；decoder `<decoder name=>` `<prematch>` / `<regex>` / `<order>` / `<fts>` / `<parent>` / `<accumulate>` / `<json_null_field>`；FIM `check_all|check_sum|check_sha1sum|check_md5sum|check_size|check_owner|check_group|check_perm|check_mtime|check_inode|report_changes|nodiff|auto_ignore|alert_new_files|scan_on_start|frequency|whodata`；`wazuh-logtest` / `wazuh-analysisd` / `wazuh-syscheckd` / `wazuh-execd` / `wazuh-db`；`/var/ossec/logs/alerts/alerts.json`；SCA `policy|check|result(passed|failed|not applicable)|remediation|compliance`；`active-response` 的 `<command>` / `<location>` / `<agent_id>` / `<level>` / `<rules_id>` / `<timeout>` / `<repeated_offenders>`。
- **ModSecurity / CRS / 欺骗**：`SecRuleEngine On|Off|DetectionOnly`、`SecRule` 的 `id|phase(1-5)|allow|deny|drop|pass|redirect|status|log|nolog|auditlog|msg|logdata|tag|severity|rev|ver|maturity|accuracy|ctl|setvar|expirevar|initcol|setsid|setuid|t:<transformation>|@<operator>`；`t:` 变换 `none|lowercase|urlDecodeUni|utf8toUnicode|htmlEntityDecode|jsDecode|cssDecode|removeNulls|compressWhitespace|normalisePath|normalizePathWin|cmdLine|base64Decode|base64DecodeExt|hexDecode|hexEncode|length|trim|removeComments|removeWhitespace|replaceNulls|replaceComments|urlEncode|parityEven7bit`；`@` 操作符 `rx|pm|pmFromFile|contains|streq|eq|ge|gt|le|lt|beginsWith|endsWith|within|ipMatch|ipMatchFromFile|detectSQLi|detectXSS|validateByteRange|validateUtf8Encoding|validateUrlEncoding|validateSchema|validateDTD|verifyCC|unconditionalMatch|strmatch|rsub`；变量 `ARGS|ARGS_NAMES|ARGS_GET|ARGS_POST|ARGS_COMBINED_SIZE|FILES|QUERY_STRING|REQUEST_URI|REQUEST_LINE|REQUEST_HEADERS|REQUEST_BODY|REQUEST_COOKIES|REQUEST_METHOD|REQUEST_PROTOCOL|RESPONSE_BODY|RESPONSE_HEADERS|RESPONSE_STATUS|REMOTE_ADDR|TX|TX:score|ANOMALY_SCORE|INBOUND_ANOMALY_SCORE|SQL_INJECTION_SCORE|XSS_SCORE|HIGHEST_SEVERITY|MATCHED_VAR|MATCHED_VARS|RULE|XML|JSON|REQBODY_PROCESSOR|REQBODY_ERROR|MULTIPART_STRICT_ERROR|URLENCODED_ERROR`；`SecRequestBodyAccess` / `SecResponseBodyAccess` / `SecRequestBodyLimit` / `SecRequestBodyLimitAction Reject|ProcessPartial` / `SecAuditEngine` / `SecAuditLogParts A|B|C|E|F|H|I|J|K|Z` / `SecAuditLogType` / `SecRuleRemoveById` / `SecRuleUpdateTargetById` / `ctl:ruleEngine=Off` / `ctl:ruleRemoveById` / `ctl:auditEngine=Off` / `ctl:requestBodyProcessor=JSON|XML|URLENCODED` / `ctl:auditLogParts`；CRS `REQUEST-901-INITIALIZATION` / `REQUEST-942-APPLICATION-ATTACK-SQLI` / `REQUEST-941-APPLICATION-ATTACK-XSS` / `RESPONSE-959-BLOCKING-EVALUATION`、`paranoia level` PL1–PL4 与 `tx.anomaly_score_threshold`；`Canarytoken` / `Thinkst Canary` / `honeytoken` / `Honeycred` / `Cowrie` / `Dionaea` / `T-Pot` / `MISP` / `TheHive` / `Cortex`。
- **陷阱**：`Falco` 的 `priority` 是规则作者标注，`--validate` 只校验语法；`syscall_event_drops.n_drops > 0` 表示**事件采集丢包**，此时告警缺失不能下「未发生」；`source=k8s_audit` 与 `source=syscall` 覆盖范围不同，别互相替代；`Tetragon` 的 `TracingPolicy` kprobe 依赖内核符号与 BTF，内核升级会失效；`matchActions: Post` 只记录不阻断，`Sigkill` 才阻断；eBPF verifier 拒绝的程序**不会加载**（静默无观测），`bpf_probe_read_user` 失败时事件仍可能上报；Wazuh `rule.level` 0–15 是告警等级不是严重度，`<ignore>` / `<if_matched_sid>` / `frequency` 会抑制告警，FIM `auto_ignore` / `nodiff` 会让变更不留内容；ModSecurity `DetectionOnly` 只记录不拦截，`ANOMALY_SCORE` 阈值与 `paranoia level` 决定误报，`ctl:ruleRemoveById` 会静默关规则，`ProcessPartial` 只检查部分 body；Canarytoken 触发只证明被读取或访问，**不证明攻击者身份**；蜜罐数据不等于真实资产。

#### L.8 权威层级补充（与 K.9 对齐，不重复）

K.9 讲的是「原始报文 → 结构化字段 → 工具 verdict → 报告结论」。L 族多出四条 K.9 没覆盖的层级规则：

1. **扫描器严重度 ≠ 可利用性**：`SARIF level`、`Trivy Severity`、`ZAP riskcode`、`Wazuh rule.level`、`promptfoo severity` 都是工具或作者标注；`CVSS` 是评分、`EPSS` 是利用概率、`CISA KEV` 是收录目录——三者与「标注」是不同维度的量，混用会把「高」当成「已打穿」。引用时分开列，不换算成分值。
2. **SBOM / 指纹 / 测绘给的是候选，不是事实**：`crt.sh name_value`、`Shodan product/version`、`FOFA app`、`CPE fuzzy match`、`amass -passive` 都是带时间戳的快照或第三方索引，须实测可达且版本与运行时一致才算证据；`VEX not_affected` 是供应商声明。
3. **AI 评测分数是概率量**：`ASR` / `pass_rate` / `risk_score` 依赖 `probe` 集合、`generations` 次数、`detector` / `scorer` 与阈值；单次、单策略、固定集上的低 ASR 不能外推到自适应攻击。**写「护栏有效」必须给尝试次数、probe 集合、detector 与置信区间**。
4. **负结论的观测链路完整性（主机侧）**：`Falco syscall_event_drops`、Tetragon verifier 加载失败、Wazuh `<ignore>`、ModSecurity `DetectionOnly`、`nuclei stop-at-first-match`、`--ignore-unfixed` 都会制造「没看到」。写「未发生 / 已防护」之前，先证观测链路在线且未静默丢弃。

#### L.9 入口动作索引（与 K.10 对应，层级最浅）

只列「怎么敲」，调用层见 L.1–L.7；占位写法不代表任何具体对象。

- **框架与 C2**：`msfconsole -q -x "use <module>; set RHOSTS <ip>; check; exit"`、`msfvenom -p <payload> LHOST=<ip> LPORT=<port> -f exe -o out.exe`、`c2lint <profile>`、`sliver-server` / `sliver generate --http <host>` / `implants`。
- **凭据**：`hashcat -m 1000 -a 0 hashes.txt wordlist.txt -r rules/best64.rule --show`、`hashcat -m 13100 -a 0 kerberos.txt wordlist.txt -O -w 3`、`john --wordlist=wordlist.txt --format=NT hashes.txt`、`hydra -L users.txt -P pass.txt -t 4 -W 5 -f ssh://<host>`、`kerbrute userenum -d <domain> --dc <dc> users.txt --safe`、`nxc smb <cidr> -u <user> -p <pass> --pass-pol`。
- **扫描与 SBOM**：`trivy image --severity HIGH,CRITICAL --ignore-unfixed <ref>`、`trivy fs --format sarif --output trivy.sarif .`、`grype <ref> -o sarif --fail-on high`、`syft <ref> -o cyclonedx-json=sbom.json`、`semgrep --config p/default --sarif --output semgrep.sarif .`、`codeql database analyze --format=sarif-latest`、`osv-scanner --lockfile=package-lock.json`、`grype db status`、`jq '.runs[].results[] | select(.baselineState=="new")' merged.sarif`。
- **AI 评测**：`garak --model_type openai --model_name <model> --probes promptinject,dan --generations 50`、`promptfoo redteam init` / `promptfoo redteam run` / `promptfoo eval -c promptfooconfig.yaml`、`pyrit_scan` / `pyrit <script>.py`。
- **测绘与指纹**：`amass enum -passive -d <domain> -o subs.txt`、`theHarvester -d <domain> -b all -l 500`、`curl -s "https://crt.sh/?q=%25.<domain>&output=json" | jq -r '.[].name_value'`、`gau <domain> --providers wayback,commoncrawl,otx | httpx -probe -status-code`、`dnsx -resp -a -cname -l subs.txt`、`testssl.sh --fast --severity HIGH <host>:443`、`sslyze --regular <host>:443`、`zap.sh -daemon -port 8080 -config api.key=<key>`。
- **运行时防护**：`falco -c /etc/falco/falco.yaml --validate /etc/falco/falco_rules.yaml`、`tetra getevents -o compact`、`bpftool prog show` / `bpftool prog dump xlated id <id>`、`wazuh-logtest -d` / `wazuh-control status`、`curl -s <url> | jq '.runs[].tool.driver.name'`。

---

## 三、覆盖实测（机器可查）

口径：把上表出现的术语（大小写不敏感）对 `src/data/preset/*.ts` 与 `src/data/preset/en/*.ts` 做全量字符串扫描，命中即视为「已落」。此前第四轮对 66 个目标术语实测覆盖 65/66，唯一缺口是 `NFC/NFKC` 归一化；本轮补上它，并消化了 4 组候选池术语，其余仍留第五节。

覆盖结果分三档写，避免把「出现在文档里」误算成「落在卡里」：

- **已落卡**：绝大多数术语已在中英双层正文或 tags 中出现（见 B/C 节标注的具体落点）。
- **本轮新落卡**：见第四节。
- **候选池**（已收集、未落卡）：见第五节，继续受 150 张定额与 160 字上限约束。

本轮改完后的逐项核查（`grep` 中英两层，正文或 tags 任一命中即计）：

| 术语 | 中文层 | 英文层 |
|---|---|---|
| `API2` / `API8` | ✓ `pentest-13` | ✓ `pentest-13` |
| `jku` / `x5u` | ✓ `pentest-11` | ✓ `pentest-11` |
| `NFC/NFKC` | ✓ `pentest-24` 正文 + tags | ✓ `pentest-24` 正文 + tags |
| `DOM sink` / `CSS 注入` / `localStorage` | ✓ `sec-audit-31` 正文 + `CSS 注入` tags | ✓ `sec-audit-31` 正文 + `CSS injection` tags |

扫描只检查字符串存在，**不校验语义**：某个术语出现在卡里不等于该卡真的把它讲透了。这层仍靠人工逐张读。

---

## 四、本轮新落卡（2026-11-04）

只把「前几轮已确认存在、但因字数挤出正文」的候选池术语补回去，**不动任何判据、不改卡片数量、不新增卡**。中英双层同步。

| 术语 | 落点 | 改法 |
|---|---|---|
| API2 Broken Authentication、API8 Security Misconfiguration | `pentest-13`「API 资产清单」 | 在 API9 / API10 后补两项，紧凑改写以留在 160 字内 |
| JWT `jku` / `x5u` | `pentest-11`「JWT 与令牌校验」 | `kid` 扩为 `kid/jku/x5u` 指向可控密钥材料 |
| Unicode 归一化 `NFC/NFKC` 形近字 | `pentest-24`「WAF 绕过验证」 | 并入编码混淆项，tags 同步 |
| DOM sink 枚举、CSS 注入、localStorage 明文令牌 | `sec-audit-31`「XSS 专项」 | 补在 scheme 白名单之后，压缩冗余措辞 |

`Reverse Tabnabbing`（`window.opener` / `noopener`）本轮**尝试过但未落卡**：`pentest-14` 现有正文已占满 160 字，实测最紧凑的改写仍为 169 字；再压缩就得删掉 `Clickjacking` 的 `X-Frame-Options` 或 `DOM Clobbering` 的 `id/name` 判据，属于用术语换术语、还削弱指导性，不划算。沿用前几轮的处理方式，留在第五节候选池等下一次换卡时再进正文。

---

## 五、候选池（已收集，未落卡）

以下术语已在来源中确认存在，本轮仍未单独成卡，留作后续替换备用。与 `2026-10-29-terminology-round3.md` 第六节的候选池口径一致。

- **WSTG-CLNT 剩余**：`local-storage` 敏感数据成条、`JS execution sink` 全量枚举、`CSTI` / `XSSI`
- **API 剩余**：API1（BOLA 已由其它卡覆盖，编号未逐条列）、API5（BFLA 同上）、API7（Server Side Request Forgery 已由 `pentest-34` 覆盖）
- **格式/解析**：`ORM Leak`、`Client-side Path Traversal`、`Reverse Tabnabbing`（`window.opener` / `noopener`，本轮因 160 字上限挤出）、`Unicode NFC/NFKC` 深层用例
- **Agentic**：`AST01–AST10` 逐条（skill 注册表投毒、manifest 签名 `ed25519`、权限范围最小化）、`MITRE ATLAS` 战术分层细化、`CSA MAESTRO` 七层逐层
- **令牌**：`jku` / `x5u` 的 JWK 集托管利用细节、`JWT` 的 `x5c` 链校验
- **其它**：`HTTP Verb Tampering`、`Session Puzzling`、`Incubated Vulnerability`、`Feature Flag Bypass` 独立成卡

替换判定标准沿用前四轮：**与现有卡语义重叠度最高、或最泛化（无动作）的卡优先被替换**。

---

## 六、纪律与边界

- 本仓库只收录**自己写的**术语整理与写法分析；第三方提示词原文一律不入库（`docs/research/agent-prompts/raw/` 已在 `.gitignore` 内，仅本地留存）。
- 术语整理不涉及提示词结构、任务树、输出分段、置信度模板等设计研究；那些属于另一类工作，不在本表范围内。
- 内容只取自公开标准与类目索引，不涉及任何具体目标或本地工作产物。
- 验证方式：`npm run test`（150 张定额、长度与唯一性、tags、变量登记、英译层覆盖与无中文、判据契约）、`npx tsc --noEmit`、`npm run build`。

---

## 七、操作术语落地（2026-11-04 补，同日第二轮重写）

### 第一轮（已作废）

先按「怎么敲」补过一批快捷键与命令行（`F5` / `ffuf -w` / `asar e`），落地 5 张卡。复核后判定**层级太浅**：只有入口动作，没说清调哪个 API、拿到什么对象、核对哪个字段，模型仍会把伪代码、反汇编与运行时观测混成一层证据。这批内容已降级为 J.8「表层入口动作」，仅作索引保留。

### 第二轮（现行）：调用层落地

把 3 张卡升级到**对象与字段级**，中英双层同步；另 2 张保留入口层动作，作为「表层 → 调用层」的对照。仍不增删卡片、分类配额不变。

| 卡 | 表层（第一轮） | 调用层（现行） |
|---|---|---|
| `sec-audit-02` 逐跳污点跳表 | `Shift+F12` / `Ctrl+X` / `F5` / `N` / `Y` | `idautils.XrefsTo` → `xrefblk_t`，按 `fl_CN`/`fl_CF` 分调用与跳转；`decompile()` → `cfunc_t` → `ctree`；伪代码与 `microcode` 冲突信下层 |
| `sec-audit-11` 静态→动态 | `semgrep --config=auto .` / `gdb` 下断 | `CodeQL DataFlow::PathNode` 从 `isSource` 追到 `isSink`；`ptrace(PTRACE_GETREGS)` 取寄存器、`SIGTRAP` 判命中 |
| `pentest-07` 保留原始证据 | `Ctrl+R` / `Export as HAR` / `tshark -r` | `IHttpListener` 抓原始字节、`HAR entries[].request/response` 字段级留痕、`tshark Follow TCP Stream` |
| `pentest-09` 参数侦察 | `arjun -u` / `ffuf -w ... -fs 0` | 保留入口层（本轮未升级） |
| `pentest-22` 泄露面扫描 | `asar e app.asar out/` | 保留入口层（本轮未升级） |

写法约束：

- 深术语进卡必须**带对象或字段**（`xrefblk_t` 的 `.type`、`cfunc_t` 的 `ctree`、`DataFlow::PathNode`），只列 API 名等于换个姿势堆名词。
- 保留原有命中与否证判据；新增的「伪代码与 microcode 冲突信下层」本身就是一条**证据层级判据**，不是装饰。
- 卡正文避开 `{...}`：`compose` 会把花括号内容当变量提取，未登记就测试失败（`entries[].request`、`ptrace(...)` 的方括号与圆括号不受影响）。
- 中英双限：中文 ≤160 字、英文 ≤480 字符。本轮 3 张中文改后最长 158 字，英文最长 468 字符。
- J.1–J.7 的整族术语（Ghidra/P-code、Frida Gum、angr/Z3、glibc heap、缓解机制、平台运行时）**只收进术语表**：每族都是完整专题，整族塞进单张卡只会变成没有动作的清单；但**单条机制判据可以落卡**，见第三轮。
- 「卡正文已顶到 160 字」这一说法只对第二轮改过的 5 张卡成立，不是全库结论。全库体检（150 张中文 + 150 张英文）显示：117 张中文卡还剩 ≥20 字余量，英文层普遍剩 200–340 字符。**不需要换卡腾配额**。

### 第三轮（本轮）：机制与陷阱层 + 落卡

第二轮的「对象 / 字段级」仍停在「调什么」；再深一层是「**这对象怎么算出来、哪层是真相、工具会在哪骗你**」，新增 **J.9 重建语义 · 权威层级 · 工具陷阱**。

J.9 的三块内容：

- **J.9.1 权威层级**：`原始字节 → insn_t（可靠）→ mba_t/microcode（可靠，CPU 实际执行）→ cfunc_t（重建假设，可错）`；规则是冲突时信下层，不把伪代码当源码。
- **J.9.2 失败模式**：逐一列出 Hex-Rays / IDA 栈帧 / Ghidra P-code / CodeQL DataFlow / 符号执行 / ptrace / Frida / Z3 各自会在哪骗人（计算跳转表、`sp-analysis failed`、不跨函数、path explosion、`PTRACE_ATTACH` 反调试、`/proc/self/maps` 反 Frida、`model()` 只给一个解等）。
- **J.9.3 内部算法**：Hex-Rays `gen_citers` + `mjst_*`、CodeQL CPG + Datalog 不动点、angr `CFGEmulated`/`CFGFast`/`explore`、Z3 `BitVec`/`Array`/`QF_BV`/`unsat core`，点明每家的盲点来源。

**本轮真正落卡 4 张**（不增删卡、不改既有判据、中英双层同步），把 J.9 的机制层压成可核对的否证判据，而不是只在文档里堆名词：

| 卡 | 语义落点 | 补进去的机制判据 | J.9 出处 |
|---|---|---|---|
| `sec-audit-19` 只报可验证结论 | 原本只管「代码要真读过」 | 反编译伪代码与求解器 `model` 只是重建假设，不是源码或运行时事实；冲突时回 `insn_t`/`mba_t` 微码或动态观测复核 | J.9.1 / J.9.2 |
| `sec-audit-06` 标注可利用性 | 原本只给三级分级 | 静态流不跨函数边界需补 `isAdditionalTaintStep`；符号执行的 `SimProcedure` 是桩、`path explosion` 会漏路径；**别把工具建模盲区写成阻断点** | J.9.2 |
| `pentest-02` 先自检我方环境 | 原本只管「工具故障别写成目标不存在」 | 插桩前查 `TracerPid` 与 `/proc/self/maps`，防反调试让 `Frida` 静默失效 | J.9.2 |
| `output-04` 证据与引用 | 原本只管「只归纳不下结论」 | 引用反编译结果须注明是 `cfunc_t` 伪代码层，不得当源码引用 | J.9.1 |

4 张卡各补一个工具术语 tag（`microcode` / `SimProcedure` / `Frida` / `cfunc_t`），界面按工具名可搜。落卡后全库体检：中文最长 160/160、英文最长 470/480，**0 超限**。

判定：J.9 的机制层已能落成「工具结果哪层可信、工具会在哪骗你」这类**否证判据**，这是它进 prompt 的正确形态；整族术语仍留 J 节备查。

---

## 八、网安工具族调用层落地（K 节，2026-11-04 第四轮）

J 节覆盖的是逆向 / 程序分析工具；本轮把同一口径平移到**网络攻防、域渗透、云与容器、检测取证**工具族，新增 K.1–K.10 十个小节，并在第一节来源表补 6 个公开的 API / 字段字典（编号 19–24，累计 24 源）。K.9 是与 J.9 对应的**网安版权威层级**：原始报文/事件字节 → 结构化字段 → 工具 verdict → 报告结论，冲突时信下层。

### 落卡 13 张（不增删卡、分类配额不变、中英双层同步）

与前三轮一致：整族术语留在 K 节备查，**只把「哪一层结果不可信」压成可核对的否证判据**写进卡，不堆名词、不改既有判据。

| 卡 | 术语族 | 补进去的判据 | K 出处 |
|---|---|---|---|
| `pentest-01` 先确认授权与范围 | `DRSUAPI DrsGetNCChanges` / `certipy req` | 批量取凭据与票据的动作须单列授权 | K.6 |
| `pentest-05` 资产测绘先行 | `-sV` CPE / `vulns.STATE.VULN` | banner 正则可伪造；NSE VULN 只是脚本判定 | K.4 / K.9 |
| `pentest-10` 只做最小验证 | `--risk 3` / `--dump-all` / `--batch` / `nuclei -validate` | 默认禁用带写操作、批量拉取与跳确认的参数；模板先校验，只取回显不落盘 | K.2 / K.3 |
| `pentest-19` 云环境检查 | `SelfSubjectRulesReview` | `can-i --list` 只列自身权限 | K.7 |
| `pentest-20` 域名与 DNS 检查 | `dig AXFR` / `dnsx -resp` | 试区传送后校验解析，只有 CNAME 不算接管 | K.10 |
| `pentest-24` WAF 绕过验证 | `--tamper` / `--identify-waf` | 只改载荷不改判定；特征匹配不等于绕过 | K.3 |
| `pentest-27` 竞争条件验证 | `engine.queue` / `openGate` | 同发须用 `gate`，无 gate 不算并发 | K.5 |
| `pentest-34` SSRF 深挖 | `PUT /latest/api/token` / `X-aws-ec2-metadata-token` | IMDSv2 先取 token 再判可达 | K.7 |
| `pentest-37` 绕过判定纪律 | `Comparer` / `AuditIssueConfidence` / `info.severity` | 逐字节 diff 才是证据；置信度与 severity 只是工具标注 | K.1 / K.2 |
| `pentest-38` 时序类统计采样 | `--time-sec` | 先测基线再按 2σ 判，工具默认阈值不算信号 | K.3 / K.9 |
| `sec-audit-37` 日志与监控审计 | `EVTX 4625` / `4688` / `Zeek conn_state` | 核对事件与连接状态；缺日志不证明未发生 | K.8 / K.9 |
| `output-24` 负结论也要报告 | `missed_bytes` / `event_type=anomaly` / `EventRecordID` | 写「未发生」前先证采集链路完整 | K.8 / K.9 |
| `general-16` 术语先统一 | `--technique` / `matchers-condition` / `event_type` / `conn_state` / `AuditIssueConfidence` | 调用层 API 名、参数名与枚举值保留原拼写，不翻译、不合并层级 | K.1–K.8 |

13 张卡各补 1 个工具术语 tag（`DCSync` / `NSE` / `nuclei` / `SelfSubjectAccessReview` / `AXFR` / `--tamper` / `gate` / `IMDSv2` / `Comparer` / `--time-sec` / `EVTX` / `anomaly` / `调用层`），中英 tags 同步，界面按工具名与字段名可搜。

### 写法约束与体检

- 深术语进卡必须**带字段或枚举**，并且连着一条判据（`vulns.STATE.VULN` 配「只是脚本判定」、`engine.queue/openGate` 配「无 gate 不算并发」）；只列 API 名不算落地。
- 卡正文避开 `{...}`：`compose` 的花括号会被当变量提取。`{{interactsh-url}}` 这类占位符只留在 K.2 文档里，不进卡。
- 中文 ≤160 字、英文 ≤480 字符。本轮改后中文最长 **160/160**（`pentest-19` 与原已顶格的 `sec-audit-02` 等持平），英文最长 **478/480**（`sec-audit-37`），全库 300 张 **0 超限**；tags 全部仍在 2–4 个区间。
- 英译层新增行 0 中文字符、0 `Chinese`；另在 `cardContracts.test.ts` 新增 13 条「K 节术语 + 判据中英同步」契约断言（测试 193 → **206** 项全绿），`npx tsc --noEmit` 与 `npm run build` 通过。
- 与第三轮同一结论：整族术语（ADCS `ESC1`–`ESC11` 全表、Impacket 全脚本、EVTX / Sysmon 事件 ID 全表、Volatility3 全插件、Zeek / Suricata 全字段）**只收进 K 节**，单条机制判据落卡。全库仍有余量，不需要换卡腾配额。

---

## 九、补遗工具族落地（L 节，2026-11-08 第五轮）

K 节收完 Web / 域渗透 / 云与容器 / 蓝队取证四条主线后，本轮补 K 没吃下的七族，新增 **L.1–L.9**，来源表补 6 个公开 API 与字段字典（编号 25–30，累计 **30 源**）：

| L 小节 | 工具族 | 代表调用层对象 |
|---|---|---|
| L.1 | 利用框架与 C2 | `CheckCode` / `Rank` / `staged payload` / `Malleable C2 profile` / `BOF BeaconDataParse` |
| L.2 | 凭据破解与喷洒 | `hashcat -m/-a/--show` / `potfile` / `Hydra -t/-W` / `Kerbrute --safe` / `nxc --pass-pol` |
| L.3 | SAST / SCA / SBOM | SARIF `results[].level` / `baselineState` / `partialFingerprints` / `purl` / `CPE 2.3` / `VEX analysis.state` |
| L.4 | Web 扫描与指纹 | ZAP `riskcode` / `confidence` / `strength` / `JA4` / `JARM` / `ANOMALY_SCORE` / raw socket |
| L.5 | AI 安全评测 | `garak probe` / `detector` / `generations` / `PyRIT scorer` / `converted_value` / `promptfoo plugins` / `strategies` / `ASR` |
| L.6 | OSINT 与测绘 | `crt.sh name_value` / Shodan `data[].timestamp` / FOFA `icon_hash` / CDX `digest` / `dnsx -resp` |
| L.7 | 运行时防护 | Falco `syscall_event_drops` / `TracingPolicy matchActions` / Wazuh `rule.level|ignore` / ModSecurity `DetectionOnly` |
| L.8 | 权威层级补充 | 扫描器标注 / 快照候选 / 概率分数 / 观测链路完整性 |
| L.9 | 入口动作索引 | 各族命令行入口 |

L.8 是这轮真正新增的判据层，与 K.9 不重复：K.9 处理「工具报了没报能不能当事实」，L.8 处理「**标注、快照、概率量、被静默丢弃的观测**」四种新的不可信来源。

### 落卡 11 张（中英双层同步，不增删卡、不动既有判据）

| 卡 | 术语族 | 补进去的判据 | L 出处 |
|---|---|---|---|
| `pentest-04` 动作分级与降速 | `Rank` / `check` / `staged payload` | check 只探测、exploit 才带副作用；staged 断链静默失败，**别把静默当没打中** | L.1 |
| `pentest-06` 账号接管专项 | `Hydra -t` / `Kerbrute --safe` / `--pass-pol` | 喷洒前对齐锁定阈值；锁定后的失败不算密码错 | L.2 |
| `pentest-23` 静态审计定级封顶 | `SARIF level` / `Severity` / `baselineState` | 工具标注不是可利用性；`unchanged` 不等于已修复 | L.3 / L.8 |
| `pentest-25` 请求走私探测 | raw socket / `CL.TE` / HTTP/2 降级 | 代理会改写 CL/TE，复现须发原始字节，代理里的成功不算数 | L.4 |
| `pentest-26` 给修复建议 | `FixedVersion` / `remediation` | 别照抄模板：先确认依赖路径在本项目可达、版本可回溯 | L.3 |
| `sec-audit-20` 给回归验证方法 | `baselineState` / `partialFingerprints` / `--ignore-unfixed` | 回归用 SARIF 基线比对，别只看退出码；静默丢弃项要说明 | L.3 |
| `sec-audit-26` AI 护栏判定基线 | `ASR` / `probe` / `generations` / `detector` | ASR 不附 probe 集、次数与 detector 就不可比 | L.5 / L.8 |
| `output-07` CVSS 评分输出 | `EPSS` / `KEV` / scanner severity | 外部度量与工具标注都不进 CVSS 向量，不换算成分值 | L.3 / L.8 |
| `output-10` 附上原文出处 | `crt.sh name_value` / Shodan `product/version` | 引用测绘与指纹要带查询字段与时间戳；证书里出现过 ≠ 当前存在 | L.6 / L.8 |
| `output-15` 输出前自检 | 证据层级 | 原始报文 / 运行时观测 / 工具判定 / 推断分开写；工具判定不得写成事实 | L.8 |
| `general-06` 列出反例 | 误报模式 | 反例覆盖软 404、banner 伪造、CPE fuzzy match、TENTATIVE、VEX 声明 | L.3 / L.4 / L.6 |

11 张卡各补 1 个工具术语 tag（`Rank` / `lockout` / `SARIF` / `raw socket` / `FixedVersion` / `baselineState` / `generations` / `EPSS` / `name_value` / `证据层级` / `误报模式`），中英同步（`output-15` 英文为 `evidence tier`、`general-06` 为 `false positive`）。

### 写法约束与体检

- 仍是「**工具术语 + 否证判据**」成对进卡，不堆名词：`staged payload` 配「静默 ≠ 没打中」、`FixedVersion` 配「不等于升级可修」、`ASR` 配「不附参数就不可比」。
- 卡正文避开 `{...}`（`compose` 会当变量提取），`results[].baselineState` 这类写法放在文档与英文卡，中文卡只留 `baselineState`；`{{interactsh-url}}` 只留文档。
- 中文 ≤160 字、英文 ≤480 字符；本轮有 6 条初稿超长（`pentest-06` / `pentest-23` / `sec-audit-20` / `sec-audit-26` 中英共 6 处），全部压缩或改投更对口的判据后重验，**BAD=0 才落卡**。
- 整族术语（Metasploit 全模块元数据、hashcat 全 hash-mode、SARIF 全对象、PyRIT 全 converter、Shodan 全过滤器、Falco 全字段、ModSecurity 全变量）**只收进 L 节备查**；单条机制判据落卡。沿用第三轮结论：全库仍有余量，不需要换卡腾配额。
- `cardContracts.test.ts` 再增 11 条「L 节术语 + 判据中英同步」断言（测试 206 → **217** 项全绿）；全库 300 张卡 **0 超限**，tags 全在 2–4；英译层新增行 0 中文字符、0 `Chinese`；`npx tsc --noEmit` 与 `npm run build` 通过。
