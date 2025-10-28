# HOH Inventory — Ready for Cloud Run (Buildpacks) + Firebase Analytics

This bundle is wired to your Firebase project **v1hohlive** and keeps Google Analytics enabled.

## Deploy (click-only)
1) Push this folder to GitHub.
2) Google Cloud Console → Cloud Run → Deploy → "Continuously deploy from a repository".
   - Build method: **Build from source (Buildpacks)**
   - Min instances: **1**
   - Auth: Allow unauthenticated (or restrict)
3) Open the Cloud Run URL.

## Realtime DB
- Firestore collections under: `profiles/{profileId}/inventory`
- The app subscribes with `onSnapshot(...)` and updates live for all users.

No .env needed (config is embedded for simplicity).
