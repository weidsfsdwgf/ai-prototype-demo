export type ProductMenuDoc = {
  menu: string;
  route: string;
  documentPath: string;
  relatedDocumentPaths?: string[];
  status: "已建立" | "持续迭代";
  updatedAt: string;
};

export const productMenuDocs: ProductMenuDoc[] = [
  {
    menu: "开始使用",
    route: "/home",
    documentPath: "docs/product/home.md",
    relatedDocumentPaths: [
      "docs/ui-guidelines.md",
      "docs/getting-started.md",
      "docs/vercel-deployment.md",
      "docs/product/README.md",
    ],
    status: "已建立",
    updatedAt: "2026-06-12",
  },
];
