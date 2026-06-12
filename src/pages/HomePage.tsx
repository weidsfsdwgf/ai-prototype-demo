import { Button, Space, Table, Tag, Tooltip, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Copy } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { SectionPanel } from "../components/SectionPanel";
import { productMenuDocs, type ProductMenuDoc } from "../data/productDocs";
import "./Page.css";

type DeliveryTask = {
  key: string;
  phase: string;
  task: string;
  output: string;
  status: "建议执行" | "按需执行";
  aiPrompt: string;
};

type TemplateAsset = {
  name: string;
  path: string;
  usage: string;
  status: "已内置" | "按需扩展";
};

const deliveryTasks: DeliveryTask[] = [
  {
    key: "init",
    phase: "01",
    task: "初始化项目",
    output: "项目名称、访问页、品牌标识和首页信息完成替换",
    status: "建议执行",
    aiPrompt:
      "请使用本项目的 prototype-agent skill，把这个模板初始化为【项目名称】原型。请修改项目名称、短名称、品牌标识、访问页文案和首页信息，并保持 PRD 入口、导航和路由正常。完成后运行 npm run build。",
  },
  {
    key: "module",
    phase: "02",
    task: "新增业务模块",
    output: "PRD、页面、导航、路由、文档映射同步完成",
    status: "建议执行",
    aiPrompt:
      "请使用本项目的 prototype-agent skill，新增【模块名称】业务模块。模块目标是【说明为什么需要它】，使用者是【角色】，核心能力包括【能力列表】。请先按模块特点编写 PRD，再按 Ant Design UI 规范实现页面，同步导航、路由、PRD 映射和文档索引，最后运行 npm run build。",
  },
  {
    key: "review",
    phase: "03",
    task: "评审后优化",
    output: "PRD、页面结构、交互逻辑、状态和规则完成同步",
    status: "按需执行",
    aiPrompt:
      "请使用本项目的 prototype-agent skill，优化【页面/模块名称】。需要调整的点是【列出问题或新要求】。请先更新对应 PRD，再调整页面结构、输入输出、交互逻辑、状态变化和业务规则，确保顶部文档入口仍能打开对应 PRD，并运行 npm run build。",
  },
  {
    key: "github",
    phase: "04",
    task: "发布到 GitHub",
    output: "构建通过、代码提交并推送到远程仓库",
    status: "建议执行",
    aiPrompt:
      "请检查当前原型是否可以发布到 GitHub。请运行 npm run build，确认无误后整理变更摘要，提交代码，并推送到远程 GitHub 仓库。如果缺少远程仓库配置，请告诉我需要提供的仓库地址。",
  },
  {
    key: "vercel",
    phase: "05",
    task: "部署到 Vercel",
    output: "Vite 构建、SPA 路由和访问码环境变量完成配置",
    status: "按需执行",
    aiPrompt:
      "请根据 docs/vercel-deployment.md 指导我把当前 GitHub 仓库部署到 Vercel。请确认 Framework Preset、Build Command、Output Directory、SPA 路由配置和访问码环境变量，并给出发布前检查清单。",
  },
  {
    key: "check",
    phase: "06",
    task: "发布前检查",
    output: "导航、路由、PRD 映射、文档入口和构建状态确认完成",
    status: "建议执行",
    aiPrompt:
      "请使用本项目的 prototype-agent skill，对当前原型做发布前检查。请确认导航、路由、PRD 映射、顶部文档入口、UI 规范遵守情况和 npm run build 结果。如发现问题，请直接修复并说明修改内容。",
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
    usage: "菜单需求、业务规则、验收标准和待确认问题",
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
  await navigator.clipboard?.writeText(prompt);
  message.success("提示词已复制");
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

export function HomePage() {
  const deliveryTaskColumns: ColumnsType<DeliveryTask> = [
    { title: "阶段", dataIndex: "phase", key: "phase", width: 82 },
    { title: "任务", dataIndex: "task", key: "task", width: 150 },
    { title: "交付结果", dataIndex: "output", key: "output", minWidth: 360 },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 110,
      render: (status: DeliveryTask["status"]) => (
        <Tag color={status === "建议执行" ? "blue" : "gold"}>{status}</Tag>
      ),
    },
    {
      title: "操作",
      key: "actions",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Space size={8}>
          <Tooltip title="复制提示词">
            <Button
              aria-label={`复制${record.task}提示词`}
              icon={<Copy size={14} />}
              onClick={() => copyPrompt(record.aiPrompt)}
              size="small"
            >
              复制
            </Button>
          </Tooltip>
        </Space>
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

  return (
    <main className="page">
      <PageHeader title="开始使用" />

      <SectionPanel title="交付任务">
        <Table
          columns={deliveryTaskColumns}
          dataSource={deliveryTasks}
          pagination={false}
          rowKey="key"
          scroll={{ x: 820 }}
        />
      </SectionPanel>

      <SectionPanel title="资产目录">
        <Table columns={assetColumns} dataSource={templateAssets} pagination={false} rowKey="name" scroll={{ x: 920 }} />
      </SectionPanel>

      <SectionPanel title="文档映射">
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
