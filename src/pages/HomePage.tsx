import { Button, Space, Steps, Table, Tag, Tooltip, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  BookOpenText,
  CheckCircle2,
  Copy,
  FileText,
  Layers3,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { SectionPanel } from "../components/SectionPanel";
import { productMenuDocs, type ProductMenuDoc } from "../data/productDocs";
import "./Page.css";

type QuickAction = {
  key: string;
  title: string;
  description: string;
  buttonLabel: string;
  tag: string;
  prompt: string;
};

type Capability = {
  key: string;
  title: string;
  description: string;
  status: "已内置" | "按项目配置";
  icon: LucideIcon;
};

type TemplateAsset = {
  name: string;
  path: string;
  usage: string;
  status: "已内置" | "按需扩展";
};

const quickActions: QuickAction[] = [
  {
    key: "init",
    title: "把模板变成你的项目",
    description: "替换项目名称、短名称、品牌标识、访问页文案和首页信息。",
    buttonLabel: "复制初始化提示词",
    tag: "第一步",
    prompt:
      "请使用本项目的 prototype-agent skill，把这个模板初始化为【项目名称】原型。请修改项目名称、短名称、品牌标识、访问页文案和首页信息，并保持 PRD 入口、导航和路由正常。完成后运行 npm run build。",
  },
  {
    key: "module",
    title: "新增第一个业务模块",
    description: "先写 PRD，再实现页面，并同步导航、路由、文档映射和目录。",
    buttonLabel: "复制模块提示词",
    tag: "核心工作",
    prompt:
      "请使用本项目的 prototype-agent skill，新增【模块名称】业务模块。模块目标是【说明为什么需要它】，使用者是【角色】，核心能力包括【能力列表】。请先按模块特点编写 PRD，再按 Ant Design UI 规范实现页面，同步导航、路由、PRD 映射和文档索引，最后运行 npm run build。",
  },
  {
    key: "check",
    title: "交付前检查",
    description: "确认导航、路由、文档入口、UI 规范和构建结果都可用于评审。",
    buttonLabel: "复制检查提示词",
    tag: "交付前",
    prompt:
      "请使用本项目的 prototype-agent skill，对当前原型做发布前检查。请确认导航、路由、PRD 映射、顶部文档入口、UI 规范遵守情况和 npm run build 结果。如发现问题，请直接修复并说明修改内容。",
  },
];

const capabilities: Capability[] = [
  {
    key: "prd",
    title: "PRD 驱动",
    description: "每个菜单都有对应需求说明，方便产品、设计、开发和测试对齐。",
    status: "已内置",
    icon: FileText,
  },
  {
    key: "ui",
    title: "Ant Design 后台规范",
    description: "表格、表单、抽屉、状态和反馈都按后台任务语义选择。",
    status: "已内置",
    icon: Layers3,
  },
  {
    key: "docs",
    title: "顶部文档抽屉",
    description: "当前页面 PRD、上手指南、UI 规范和部署指南都能在应用内查看。",
    status: "已内置",
    icon: BookOpenText,
  },
  {
    key: "deploy",
    title: "GitHub + Vercel",
    description: "保留 Vite 构建、SPA 路由配置和访问码预览保护能力。",
    status: "按项目配置",
    icon: Rocket,
  },
];

const deliverySteps = [
  {
    title: "替换项目身份",
    description: "先把模板名称、访问页和品牌标识换成当前项目。",
  },
  {
    title: "沉淀菜单 PRD",
    description: "写清模块目标、使用角色、输入输出、规则、状态和验收标准。",
  },
  {
    title: "实现可评审页面",
    description: "按 Ant Design 组件语义完成页面、导航、路由和文档映射。",
  },
  {
    title: "构建并发布",
    description: "运行 npm run build，通过后推送到 GitHub，再连接 Vercel 预览。",
  },
];

const templateAssets: TemplateAsset[] = [
  {
    name: "项目配置",
    path: "src/app/appConfig.ts",
    usage: "项目名称、短名称、品牌标识和访问页文案",
    status: "已内置",
  },
  {
    name: "导航与路由",
    path: "src/app/navigation.tsx / src/app/router.tsx",
    usage: "左侧菜单、页面地址和路由组件",
    status: "已内置",
  },
  {
    name: "PRD",
    path: "docs/product",
    usage: "菜单需求、业务规则、验收标准和实施边界",
    status: "已内置",
  },
  {
    name: "UI 规范",
    path: "docs/ui-guidelines.md",
    usage: "Ant Design 组件选型、页面结构、表格、表单和反馈规则",
    status: "已内置",
  },
  {
    name: "部署指南",
    path: "docs/vercel-deployment.md",
    usage: "GitHub 和 Vercel 发布配置",
    status: "已内置",
  },
  {
    name: "业务模块",
    path: "src/features",
    usage: "复杂业务的 api、hooks、types、mock 和 components",
    status: "按需扩展",
  },
];

const copyPrompt = async (prompt: string) => {
  try {
    await navigator.clipboard?.writeText(prompt);
    message.success("提示词已复制");
  } catch {
    message.error("复制失败，请手动复制");
  }
};

const assetColumns: ColumnsType<TemplateAsset> = [
  { title: "资产", dataIndex: "name", key: "name", width: 130 },
  { title: "路径", dataIndex: "path", key: "path", width: 320 },
  { title: "维护内容", dataIndex: "usage", key: "usage", minWidth: 360 },
  {
    title: "状态",
    dataIndex: "status",
    key: "status",
    width: 110,
    render: (status: TemplateAsset["status"]) => (
      <Tag color={status === "已内置" ? "green" : "gold"}>{status}</Tag>
    ),
  },
];

const productDocColumns: ColumnsType<ProductMenuDoc> = [
  { title: "菜单", dataIndex: "menu", key: "menu", width: 130 },
  { title: "路由", dataIndex: "route", key: "route", width: 180 },
  { title: "PRD", dataIndex: "documentPath", key: "documentPath", minWidth: 320 },
  {
    title: "状态",
    dataIndex: "status",
    key: "status",
    width: 120,
    render: (status: ProductMenuDoc["status"]) => (
      <Tag color={status === "持续迭代" ? "blue" : "green"}>{status}</Tag>
    ),
  },
  { title: "更新日期", dataIndex: "updatedAt", key: "updatedAt", width: 130 },
];

export function HomePage() {
  return (
    <main className="page home-page">
      <PageHeader
        title="开始使用"
        description="从项目配置、PRD、页面实现到线上评审，这里放着一套后台原型交付路径。"
        actions={
          <Space wrap>
            <Tooltip title="复制项目初始化提示词">
              <Button icon={<Copy size={14} />} onClick={() => copyPrompt(quickActions[0].prompt)} type="primary">
                初始化项目
              </Button>
            </Tooltip>
          </Space>
        }
      />

      <section className="home-hero" aria-label="产品原型模板概览">
        <div className="home-hero__content">
          <Tag color="blue">ToB 后台原型模板</Tag>
          <h2>把业务想法变成可评审、可部署的后台页面</h2>
          <p>
            适合管理后台、审批流程、配置中心、台账列表和数据维护类原型。先让 Codex 生成 PRD，再同步页面、导航、路由和文档入口。
          </p>
          <Space wrap size={10}>
            <Button icon={<Copy size={14} />} onClick={() => copyPrompt(quickActions[1].prompt)} type="primary">
              新增业务模块
            </Button>
            <Button icon={<CheckCircle2 size={14} />} onClick={() => copyPrompt(quickActions[2].prompt)}>
              交付前检查
            </Button>
          </Space>
        </div>
        <div className="home-hero__facts" aria-label="模板关键信息">
          <div className="home-fact">
            <span>适用场景</span>
            <strong>后台管理原型</strong>
          </div>
          <div className="home-fact">
            <span>协作方式</span>
            <strong>PRD + 页面</strong>
          </div>
          <div className="home-fact">
            <span>发布路径</span>
            <strong>GitHub + Vercel</strong>
          </div>
        </div>
      </section>

      <SectionPanel title="从这里开始">
        <div className="home-action-grid">
          {quickActions.map((action) => (
            <article className="home-action" key={action.key}>
              <div className="home-action__header">
                <Tag color={action.key === "module" ? "blue" : "default"}>{action.tag}</Tag>
                <h3>{action.title}</h3>
              </div>
              <p>{action.description}</p>
              <Button icon={<Copy size={14} />} onClick={() => copyPrompt(action.prompt)}>
                {action.buttonLabel}
              </Button>
            </article>
          ))}
        </div>
      </SectionPanel>

      <div className="home-dashboard-grid">
        <SectionPanel title="交付路径">
          <Steps current={0} direction="vertical" items={deliverySteps} />
        </SectionPanel>

        <SectionPanel title="内置能力">
          <div className="home-capability-grid">
            {capabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <article className="home-capability" key={capability.key}>
                  <div className="home-capability__icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div className="home-capability__content">
                    <div className="home-capability__title">
                      <h3>{capability.title}</h3>
                      <Tag color={capability.status === "已内置" ? "green" : "gold"}>{capability.status}</Tag>
                    </div>
                    <p>{capability.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </SectionPanel>
      </div>

      <SectionPanel title="项目资产">
        <Table columns={assetColumns} dataSource={templateAssets} pagination={false} rowKey="name" scroll={{ x: 920 }} />
      </SectionPanel>

      <SectionPanel title="文档入口">
        <Table
          columns={productDocColumns}
          dataSource={productMenuDocs}
          pagination={false}
          rowKey="route"
          scroll={{ x: 820 }}
        />
      </SectionPanel>
    </main>
  );
}
