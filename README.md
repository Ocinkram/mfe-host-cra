# mfe-host-cra

Local Create React App (CRA 5) host for embedding the POFChat Vite Module Federation remote.

This folder is **gitignored** in the parent POFChat repo. Integration steps match [`../src/embed/HOST_INTEGRATION_CRA.md`](../src/embed/HOST_INTEGRATION_CRA.md).

Webpack Module Federation resolves `import … from 'pofchat/App'` at runtime from the remote — there is no local `pofchat` npm package.

## Prerequisites

- CRA **5** (webpack 5) — already set up here
- POFChat remote built and previewed (default **`:4173`**)
- Host runs on **`:3000`** (`npm start`) unless `PORT` is set

Do **not** share React / ReactDOM / Emotion / MUI with the remote (`shared: {}` in `craco.config.js`).

## Remote URL (env)

CRA embeds `REACT_APP_*` at **compile** time. Default:

```text
http://localhost:4173/assets/remoteEntry.js
```

Override when preview uses another port/origin:

```powershell
$env:REACT_APP_POFCHAT_REMOTE_ENTRY='http://localhost:4174/assets/remoteEntry.js'
npm start
```

Restart/rebuild the host after changing this env. Remote **`VITE_REMOTE_ORIGIN`** must match the origin that actually serves those assets (chunk URLs are baked into `remoteEntry.js`).

Do **not** use classic `pofchat@http://…/remoteEntry.js` — Vite’s entry is ESM (`import.meta`). This host uses a **promise + `import(/* webpackIgnore: true */)`** loader in `craco.config.js`.

## Run (two processes)

### 1. POFChat remote (repo root)

```bash
pnpm generate-env
pnpm build:remote
pnpm preview
```

Confirm the live URL returns JavaScript (not HTML), e.g.:

```text
http://localhost:4173/assets/remoteEntry.js
```

### 2. CRA host (this folder)

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) → **Open chat**.

If port **3000** is busy: `$env:PORT='3001'; npm start`.

## Checklist

1. Network: `remoteEntry.js` and follow-on chunks are **JS**, CORS allows the CRA origin
2. Console: no `import.meta` / `ScriptExternalLoadError` / share-scope errors
3. Mount: chat renders without React **#321**; `.pofchat-embed-root` / `data-pofchat-embed` present
4. Assets: images/CSS load from the remote origin (`VITE_REMOTE_ORIGIN`), not the host
5. SSO: missing session may full-page redirect to POFSIS SSO (leaves the host)

Smoke helper (Edge / Playwright): from repo root, `node mfe-host-cra/scripts/smoke-mf.cjs` (requires `@playwright/test` from parent).

## Scripts

| Script | Command |
|---|---|
| Start | `npm start` (`craco start`) |
| Build | `npm run build` |
| Test | `npm test` |
