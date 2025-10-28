# HOH Inventory — Click-Only Deploy (Cloud Run + Firestore)

## 1) Fill Firebase config
- Duplicate `.env.sample` to `.env` and paste your Firebase Web App config values.
- In Firebase Console → Project settings → "Your apps" → Web, copy the config.

## 2) Push to GitHub
Commit `.env` (ok for Firebase client values) or set them in Cloud Build (Buildpacks) as build-time env vars.

## 3) Cloud Run → Deploy from repository (Build from source / Buildpacks)
- Region: pick closest
- Authentication: Allow unauthenticated (or restrict)
- Autoscaling: set Min instances = 1 (always up)

## 4) Done
Cloud Run URL is your live app. Firestore changes propagate in real-time via onSnapshot.
