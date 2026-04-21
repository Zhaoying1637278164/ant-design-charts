# 沉默的荣耀｜人物信念主题展

该专题页基于站点现有 `dumi + React` 技术栈实现，入口文件为 `index.zh.md`。

## 本地预览

先确认你在**项目根目录**，并且本机已安装 Node.js（建议 `>=18`）。

### 方式 A（推荐）：使用 pnpm

如果报错 `zsh: command not found: pnpm`，先安装 pnpm：

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

如果你的 Node 版本较旧，也可以：

```bash
npm install -g pnpm
```

然后再运行：

```bash
pnpm --dir site start
```

启动后访问：

- `http://localhost:8000/manual/silent-glory`

### 方式 B：不装 pnpm，直接用 npm

```bash
cd site
npm install
npm run start
```

再访问：

- `http://localhost:8000/manual/silent-glory`

## 可替换内容位置

- 文案与结构数据：`data.ts`
- 页面结构：`ExhibitionPage.tsx`
- 视觉样式：`styles.module.less`

## 后续接入建议

- 将 `responseMock` 区块替换为真实留言 API。
- 将各模块 `visualHint / imageHint / cue` 映射到真实素材 URL。
