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
3. Alternatively use the included `render.yaml` blueprint for both demos and the standalone QA lab.

After deploy, update `window.__HORIZON_MANAGED_ORIGINS__` in each `index.html` (or your real Render URLs) so they match your live origins.

## Recorder Submit QA Lab

The lab in `recorder-submit-lab/` is one static app with eight cases. For a standalone Render static site, use `recorder-submit-lab` as the publish directory. If you already publish the repository root, open `/recorder-submit-lab/` on that site. Configure the lab's actual origin in the browser extension as you would for any test app.

Start a fresh login recording for each case. Type the displayed sample values, follow the case-specific instruction, and stop recording on the **Sign-in successful** page. Compare the extension’s Submit state in the baseline against the phone identifier, CSS utility class, legacy click control, Enter without a click, plain navigation link, button in a second form, and numeric username cases. The lab navigates to a static success page and never sends or stores input.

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