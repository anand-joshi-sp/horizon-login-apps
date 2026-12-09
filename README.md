# Horizon Financial login demos (Render)

Static replicas of two enterprise login screens, rebranded for **Horizon Financial**, prepared for [Render](https://render.com) static hosting and SailPoint Connectivity Browser Extension recorder setup.

| App | Folder | Render service name |
|-----|--------|---------------------|
| SNAP (Streamlined New Account Processing) | `snap-login/public` | `horizon-snap-login` |
| VCARS Web Maintenance System | `vcars-login/public` | `horizon-vcars-login` |

## Deploy on Render

1. Push this repo to GitHub (public or private).
2. In Render: **New → Blueprint** and connect the repo, or create two **Static Sites** pointing at:
   - Publish directory: `snap-login/public`
   - Publish directory: `vcars-login/public`
3. Alternatively use the included `render.yaml` blueprint for both services in one deploy.

After deploy, update `window.__HORIZON_MANAGED_ORIGINS__` in each `index.html` (or your real Render URLs) so they match your live origins.

## SailPoint recorder localStorage

On each page load, `js/sp-recorder-config.js` sets:

- `sp-recorder.disclosure-consent.v1` — disclosure acknowledgment
- `userOriginConfig` — `managedAppOrigins` for both demo apps

These mirror the WebCollections / SNAP configuration you provided for identity connector recording workflows.

## Local preview

```bash
npx --yes serve snap-login/public -p 3001
npx --yes serve vcars-login/public -p 3002
```

## Disclaimer

Demo UI only. No authentication backend. Do not use real credentials.