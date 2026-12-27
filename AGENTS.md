# Lockbox Local

- This repository is the user's GitHub fork. `origin` is Thiag07/lockbox-local and `upstream` is bleriotnoguia/lockbox-local.
- Work on a feature branch. Do not push, create tags, or publish releases without the user's authorization.
- The desktop app uses React, TypeScript, Vite, Tauri 2 and Rust.
- Run `npm ci` and `npm run build` for frontend validation.
- Native Windows builds require the MSVC C++ toolchain. If unavailable locally, use the Windows development build workflow on GitHub Actions after an authorized push.
- The development workflow uploads an executable without publishing a release.
- Preserve encryption and export format compatibility with Lockbox Mobile. Use synthetic data for tests and never commit secrets.
- Report checks that could not be run.
