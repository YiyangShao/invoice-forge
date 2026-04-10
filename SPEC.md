# SPEC: InvoiceForge — 非订阅 Invoice 生成器

## 1. 产品定位

**一句话：** 你最后一次被订阅制 invoicing 工具收钱。

**定位：** 不是"更好用的 invoicing 工具"，是"干净、无 logo、无订阅"的替代品。

**目标用户：**
- Freelancer（独立工作者）
- 小工作室（2-5 人）
- 讨厌订阅制的个人小 business
- 需要偶尔开 Invoice 但不想被月费绑定的任何人

**核心主张：** 一次购买，永久干净。没有 "powered by X" logo，没有订阅邮件，没有月底提醒。

---

## 2. 竞品对比

| 竞品 | 价格 | Logo/Branding | 痛点 |
|------|------|---------------|------|
| Wave | 免费 | 有 "powered by Wave"（付费才能去） | 免费有 branding |
| FreshBooks | $17/月 | 无 | 订阅制，贵 |
| PandaDoc | 免费版 | 无 | 每月只能 5 份文档 |
| Invoice Ninja | Self-hosted | 无 | 需要技术能力搭建 |
| **InvoiceForge（我们）** | **$49 lifetime** | **无，完全干净** | **没有竞品能同时做到** |

---

## 3. MVP 功能清单（v1）

### 3.1 Invoice 创建

**必做：**
- [ ] 输入 Invoice 信息：Invoice 编号（自动生成）、日期、到期日
- [ ] 发件人信息：姓名、公司名、地址、邮箱
- [ ] 收件人信息：客户姓名、公司名、地址、邮箱
- [ ] 账单明细：描述、数量、单价、总价（自动计算）
- [ ] 多行项目支持（add/remove 行）
- [ ] 货币选择：USD, EUR, GBP, CAD, AUD（默认 USD）
- [ ] 税费计算：手动输入税率%，自动计算税额
- [ ] 备注字段（可选）

**验收标准：** 用户能在 2 分钟内填写完一张完整 Invoice，所有字段正确显示在预览区。

### 3.2 PDF 导出

**必做：**
- [ ] 实时 PDF 预览（浏览器内渲染）
- [ ] 一键下载 PDF 文件
- [ ] PDF 文件名：`Invoice-{编号}-{客户名}.pdf`（如 `Invoice-001-AcornDesign.pdf`）
- [ ] PDF 布局：专业、干净、适合打印
- [ ] 无任何 branding/logo

**验收标准：** 下载的 PDF 在 Chrome/Safari/Firefox 上打开，布局一致，无乱码，无 logo。

### 3.3 模板系统

**必做：**
- [ ] 至少 3 个 Invoice 模板（Professional / Modern / Minimal）
- [ ] 模板切换实时预览
- [ ] 模板存储在 localStorage，下次打开记住上次选择

**验收标准：** 用户切换模板后，预览区立即更新，无需刷新页面。

### 3.4 界面交互

**必做：**
- [ ] 所有表单输入实时反映到预览区
- [ ] 预览区可滚动查看完整 Invoice
- [ ] 移动端基本可用（Responsive）

**验收标准：** 在 iPhone 12 上操作，Invoice 预览仍然清晰、可读。

---

## 4. 用户流程

```
用户打开页面
  ↓
填写发件人信息（首次使用后记住）
  ↓
添加客户信息
  ↓
添加账单明细行
  ↓
选择模板（可选）
  ↓
选择货币 + 税费
  ↓
实时预览 Invoice
  ↓
点击"下载 PDF" → 浏览器下载
```

---

## 5. 技术方案

**技术栈：**
- Next.js + TypeScript + Tailwind CSS
- PDF 生成：`react-pdf` 或 `jspdf` + `html2canvas`
- 模板系统：React components（模板作为 React 组件）
- 状态管理：React useState + localStorage
- 部署：Vercel（lucasye378-9140s-projects）

**不需要：**
- 数据库（所有数据 localStorage）
- 用户账号系统
- AI / LLM
- 复杂的支付架构（lifetime purchase 走 Stripe Checkout）

**PDF 渲染策略：**
- 使用 `html2canvas` 将预览 DOM 转为 canvas
- 使用 `jsPDF` 将 canvas 转为 PDF
- 或使用 `@react-pdf/renderer` 直接用 React 渲染 PDF

---

## 6. 定价策略（v1）

| 方案 | 价格 | 说明 |
|------|------|------|
| Lifetime | $49 | 一次付清，永久使用 |
| — | — | v2 可增加团队协作（$9/月），但 v1 不做 |

**Stripe 接入：** Noah 在 v1 上线后配置 Stripe Checkout Lifetime 购买。

---

## 7. v2 规划（不是 v1 范围）

以下功能在 v1 验收通过后再说：

- Contract 生成（MSA/SOW 模板）
- 多用户/团队版
- 发送 Invoice 链接给客户
- Invoice 历史管理（localStorage 扩展）
- 更多模板

---

## 8. 验收流程

1. Noah 完成开发 → 通知 Max
2. Max 在浏览器做 E2E 测试（按上面的"验收标准"）
3. Max 验收通过 → 标记 v1 完成
4. 进入变现阶段：接入 Stripe、发布 Product Hunt

---

## 9. 文件结构

```
invoice-forge/
├── src/
│   ├── app/
│   │   └── page.tsx          # 主页面
│   ├── components/
│   │   ├── InvoiceForm.tsx   # 表单组件
│   │   ├── InvoicePreview.tsx # 预览组件
│   │   ├── TemplateSelector.tsx # 模板选择
│   │   └── templates/        # 模板组件
│   │       ├── Professional.tsx
│   │       ├── Modern.tsx
│   │       └── Minimal.tsx
│   ├── hooks/
│   │   └── useInvoiceForm.ts # 表单状态 hook
│   ├── lib/
│   │   └── pdf.ts           # PDF 生成逻辑
│   └── types/
│       └── index.ts         # TypeScript 类型
├── SPEC.md
└── package.json
```

---

## 10. 命名

**产品名：** InvoiceForge

**Tagline：** Invoices without the subscription.

**GitHub repo：** `invoice-forge`

**Vercel project：** `invoice-forge`

---

_Version 1.0 — 2026-04-10 — Max_
