# Aldine Docs

[简体中文](#简体中文) | [English](#english)

---

## English

User documentation for Aldine Labs software, published at **docs.aldine.cn**.

### Layout

```text
<product>/
  zh-CN/    Simplified Chinese pages
    <group>/index.md   A group's own page: a short intro and links to its pages
    <group>/<page>.md  One topic per page
  en/       English pages, same paths as zh-CN
  images/   Screenshots
    zh-CN/  Of the software itself, for the Chinese pages
    en/     The same pictures with the English interface
    <other folders>  Of third-party websites, shared by both languages
```

Keep pages small and focused (one task or topic each). Group related pages in a folder; the folder's `index.md` is the group's page. The sidebar is built from this tree, ordered by `order` in the front matter. Pages link to each other as relative `.md` paths; the site rewrites them to URLs. When a page moves, keep its old address working with a redirect page, like `src/pages/[locale]/pine/connect-models/octavo.astro`. The language switcher on the site links the two versions, so pages do not link to each other themselves.

| Product | Pages |
| --- | --- |
| Pine | [简体中文](./pine/zh-CN/getting-started.md) · [English](./pine/en/getting-started.md) |

### Writing rules

- Every page exists in both languages at the same path, with the same sections in the same order.
- Pine's interface text: in Chinese pages write `中文（English）` using the text from Pine's zh-CN language pack; in English pages use the en-US text. Text on third-party sites stays as it appears there.
- Screenshots are WebP, 1400 px wide, with a red box and a number on each element to click (numbers follow the order of the steps). Redact names, emails, balances, keys, and IP addresses before saving. Take pictures of the software itself once per language, under the same file name in `images/zh-CN` and `images/en`, with demo data.
- Never put API keys, passwords, or personal data in a page or a screenshot.
- Use relative links inside this repository. Link to source files in other repositories with absolute GitHub URLs.
- Callouts use GitHub's syntax: `> [!NOTE]`, `> [!WARNING]`, `> [!CAUTION]`.
- What is not open to everyone yet follows a flag of Aldine Account: a page inside a group with `flag: api-keys` in its front matter, or plain paragraphs in `<div data-flag="api-keys">`, with a blank line inside and outside each tag. The site shows them only while the flag's default is on, which it asks Aldine Account in the browser, so switching takes no deploy. A page behind a flag stays `noindex` and out of the sitemap until the line is removed. This hides nothing from someone who looks at the source.

### Keeping docs in step with the software

When a change in the software alters the interface or a documented flow, update the page here in the same cycle and link the two pull requests to each other.

### The site

Astro builds static pages; the interface is React with shadcn components (Rhea style, Neutral colors, `components.json`), the same as aldine.cn. The theme in `src/styles/global.css`, the components in `src/components/ui` and the header and footer in `src/components/site` are copies of the main site's, so a change there needs the same change here. Search runs in the browser on `/<locale>/search.json`, which the build makes from the pages.

The phone's menu in `src/components/react-bits` is adapted from [React Bits](https://reactbits.dev) and used here as part of this site. It keeps its own license, MIT + Commons Clause (`src/components/react-bits/LICENSE.md`), which does not allow the component itself to be sold, sublicensed or redistributed.

### Deploying

The site is static and is hosted on Tencent EdgeOne Pages at **docs.aldine.cn**; every push to `main` is built and published.

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `bun install --frozen-lockfile && bun run check:content && bun run build` |
| Output directory | `dist` |
| Environment variable | `SITE_URL` = `https://docs.aldine.cn` |

Needs Node 22.12 or newer and Bun 1.3.4 (see `engines` and `packageManager` in `package.json`). `SITE_URL` sets canonical URLs and the sitemap at build time. Run `bun run dev` to work locally and `bun run check` for type checks.

---

## 简体中文

Aldine Labs 软件的用户文档，发布在 **docs.aldine.cn**。

### 目录结构

```text
<产品>/
  zh-CN/    简体中文页面
    <分组>/index.md   分组自己的页面：简短介绍和各页面的链接
    <分组>/<页面>.md  每页一个主题
  en/       英文页面，路径与 zh-CN 一致
  images/   截图
    zh-CN/  软件自身的界面，供中文页面使用
    en/     同样的画面，英文界面
    <其他文件夹>  第三方网站的截图，两种语言共用
```

页面保持小而聚焦（每页一个任务或主题）。相关页面放进同一个文件夹，文件夹的 `index.md` 就是该分组的页面。侧栏按这棵树生成，顺序由 front matter 的 `order` 决定。页面之间用相对的 `.md` 路径互相链接，站点会改写成网址。页面改了地址时，用一个跳转页保留旧地址，参考 `src/pages/[locale]/pine/connect-models/octavo.astro`。站点的语言切换负责连接中英两个版本，页面里不需要互相链接。

| 产品 | 页面 |
| --- | --- |
| Pine | [简体中文](./pine/zh-CN/getting-started.md) · [English](./pine/en/getting-started.md) |

### 写作约定

- 每个页面都要有中英文两个版本，路径一致、章节和顺序一致。
- Pine 的界面文案：中文页面用 zh-CN 语言包的原文，不加英文括注；英文页面用 en-US 原文。第三方网站上的文案保持它们本来的样子。
- 截图用 WebP，宽 1400 px，在要点击的位置画红框并标上序号（序号就是步骤顺序）。保存前要对姓名、邮箱、余额、密钥和 IP 地址做脱敏。软件自身的界面每种语言各截一份，用同样的文件名放在 `images/zh-CN` 和 `images/en`，画面里使用演示数据。
- 页面和截图里不要出现 API Key、密码或个人数据。
- 仓库内部用相对链接；指向其他仓库源码的链接用 GitHub 绝对地址。
- 提示块使用 GitHub 语法：`> [!NOTE]`、`> [!WARNING]`、`> [!CAUTION]`。
- 还没有对所有人开放的内容跟随 Aldine 账户的 flag：分组内的页面在 front matter 写 `flag: api-keys`，或把普通段落放进 `<div data-flag="api-keys">`（标签前后和内侧都空一行）。只有 flag 的默认值打开时站点才显示，浏览器访问时向 Aldine 账户查询，切换无需部署。带 flag 的页面在删掉这一行之前一直是 `noindex`，也不进站点地图。这不能对查看源码的人隐藏内容。

### 与软件保持同步

软件的改动影响了界面或已记录的流程时，在同一个周期内更新这里的对应页面，并让两边的 PR 互相链接。

### 站点

Astro 生成静态页面，界面用 React 和 shadcn 组件（Rhea 风格、Neutral 配色，见 `components.json`），与 aldine.cn 一致。`src/styles/global.css` 的主题、`src/components/ui` 的组件以及 `src/components/site` 的页头和页脚都是从官网复制来的，官网改动后这里要同步修改。搜索在浏览器里进行，使用构建时从页面生成的 `/<语言>/search.json`。

`src/components/react-bits` 里的手机菜单改编自 [React Bits](https://reactbits.dev)，作为本站的一部分使用。它沿用自己的许可 MIT + Commons Clause（见 `src/components/react-bits/LICENSE.md`），不允许出售、再授权或再分发组件本身。

### 部署

站点是纯静态的，托管在腾讯云 EdgeOne Pages 的 **docs.aldine.cn**；每次推送到 `main` 都会构建并发布。

| 设置 | 值 |
| --- | --- |
| 根目录 | 仓库根目录 |
| 构建命令 | `bun install --frozen-lockfile && bun run check:content && bun run build` |
| 输出目录 | `dist` |
| 环境变量 | `SITE_URL` = `https://docs.aldine.cn` |

需要 Node 22.12 及以上和 Bun 1.3.4（见 `package.json` 的 `engines` 与 `packageManager`）。`SITE_URL` 决定构建时的 canonical 地址和站点地图。本地用 `bun run dev` 开发，`bun run check` 做类型检查。
