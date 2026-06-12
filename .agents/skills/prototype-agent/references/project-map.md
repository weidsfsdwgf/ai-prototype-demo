# Prototype Template Project Map

## Stack

- React 19, TypeScript, Vite, React Router, Ant Design 5, Zustand, lucide-react.
- This is a ToB back-office prototype template. Prioritize efficient admin workflows, structured data, and reviewable product behavior.

## Core Files

- `src/app/appConfig.ts`: app name, short name, default route, access-page copy.
- `src/app/navigation.tsx`: side navigation entries.
- `src/app/router.tsx`: application routes.
- `src/data/productDocs.ts`: mapping from route/menu context to PRDs.
- `docs/product/README.md`: PRD index shown in the app.
- `docs/product/_template.md`: user-facing copy of PRD output requirements.
- `.agents/skills/prototype-agent/references/prd-requirements.md`: skill-runtime PRD output requirements.
- `.agents/skills/prototype-agent/references/ui-guidelines.md`: skill-runtime Ant Design component selection and reset UI rules.
- `.agents/skills/prototype-agent/references/delivery-workflow.md`: skill-runtime route, menu, PRD, and verification checklist.
- `src/components/`: reusable shell and admin UI components.
- `api/auth/*`, `api/_access-session.js`, `middleware.js`: optional access-code preview protection.

## Ant Design Component Selection

- `Layout`, `Menu`, `Breadcrumb`: app shell, side navigation, and current location.
- `Table`, `Pagination`, `Tag`, `Tooltip`: structured management data, status, pagination, and row actions.
- `Form`, `Input`, `Select`, `DatePicker`: query conditions and field input.
- `InputNumber`, `Radio`, `Switch`, `Upload`: numeric, choice, binary, and attachment fields.
- `Drawer`: contextual edit, detail, approval, and local configuration without losing the current page.
- `Modal`, `Popconfirm`, `Result`: interruption, confirmation, submit result, unauthorized, and error states.
- `Descriptions`, `Tabs`, `Collapse`, `Timeline`: object details, grouped information, related data, and activity.
- `Space`, `Flex`, `Divider`, CSS Grid: spacing, toolbars, button groups, and responsive sections.

## Business Page Checklist

- PRD exists under `docs/product/` and covers the module reason, users, capabilities, inputs, actions, outputs, state changes, business rules, edge cases, acceptance criteria, and pending questions.
- Page component exists under `src/pages/` or a feature directory and follows `docs/ui-guidelines.md`.
- Navigation entry exists in `src/app/navigation.tsx`.
- Route exists in `src/app/router.tsx`.
- PRD mapping exists in `src/data/productDocs.ts`.
- PRD is listed in `docs/product/README.md`.
- Header docs entry can open the current page's PRD.
- `npm run build` passes.

## Design Guardrails

- Use one route for one primary task.
- Use tables for structured management data; include pagination for ordinary lists.
- Keep business pages high-fidelity and operational: visible text should be labels, data, statuses, actions, validation, or feedback. Do not add explanatory copy for obvious list/filter/table behavior; put design and usage explanation in PRDs/docs.
- Do not add KPI/metric cards by default. Add them only when the user needs those figures to make decisions on the current page.
- Do not wrap primary lists in titled panels just to repeat the module name or label an obvious table.
- Right-align numeric, amount, and ratio columns.
- Keep action groups layered: query actions, primary business actions, tools, and dangerous actions.
- Use `TableActions` for row actions; collapse larger sets into a more menu.
- Keep cards and panels at 8px radius or less.
- Avoid nested cards, decorative hero sections, large marketing copy, and one-off color palettes.
