# Original Windows portable rebuild

- User explicitly requested recompiling the ORIGINAL app with import/export and the SAME original data profile. This branch is codex/original-portable; codex/dev-setup remains the independent fork.
- Preserve com.lockbox.local and original database paths and crypto. Never open, edit or delete personal vaults for tests.
- Changes from upstream original are build dependencies, portable packaging and visible build identification. Do not migrate, copy or clear user data.
- Use npm ci and npm run build. Native CI runs cargo test --locked --release and Tauri --no-bundle with --locked.
- Keep Cargo.lock committed and Rust/npm Tauri versions aligned.
- No tags, releases or merges without explicit user authorization.