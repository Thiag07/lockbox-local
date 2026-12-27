# Lockbox Local

- This repository is the user's GitHub fork. `origin` is Thiag07/lockbox-local and `upstream` is bleriotnoguia/lockbox-local.
- Work on a feature branch. Do not push, create tags, or publish releases without the user's authorization.
- The desktop app uses React, TypeScript, Vite, Tauri 2 and Rust.
- Run `npm ci` and `npm run build` for frontend validation.
- Native Windows builds require the MSVC C++ toolchain. If unavailable locally, use the Windows development build workflow on GitHub Actions after an authorized push.
- The development workflow uploads an executable without publishing a release.
- Preserve encryption and export format compatibility with Lockbox Mobile. Use synthetic data for tests and never commit secrets.
- Report checks that could not be run.
- The Windows fork is named Lockbox Fork, with identifier `com.thiag07.lockboxfork`. Its database must use Tauri's `app_local_data_dir`, never the original `com.lockbox.local` profile or the working directory. Do not restore automatic migration from the original app. The original profile contains real user passwords; tests must use synthetic data only. See `docs/IDENTIDADE.md`.
- Keep Cargo.lock committed. Native CI uses `--locked`; align Tauri Rust/npm minor versions and exact plugin versions when updating dependencies. Run the storage/identity tests with `cargo test --locked --release --manifest-path src-tauri/Cargo.toml` after the frontend build.
