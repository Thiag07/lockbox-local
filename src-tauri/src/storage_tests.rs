use super::Database;
use std::fs;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

#[test]
fn isolated_profile_starts_empty_and_never_migrates_existing_data() {
    let unique = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    let root = std::env::temp_dir().join(format!(
        "lockbox-fork-isolation-{}-{unique}",
        std::process::id()
    ));
    let original_dir = root.join("com.lockbox.local");
    let fork_dir = root.join("com.thiag07.lockboxfork");
    let original_file = original_dir.join("lockbox_secure.db");
    let fork_file = fork_dir.join("lockbox_secure.db");
    let legacy_file = fork_dir.join("lockbox.db");

    // All fixtures are synthetic and live under this test's temporary directory.
    {
        let original = Database::new(&original_dir).unwrap();
        original.set_setting("profile_fixture", "original").unwrap();
        original
            .conn
            .execute(
                "INSERT INTO lockboxes (name, content, is_locked, unlock_delay_seconds,
             relock_delay_seconds, created_at, updated_at)
             VALUES ('ORIGINAL_FIXTURE', 'synthetic content', 1, 60, 3600, 0, 0)",
                [],
            )
            .unwrap();
    }
    let original_before = fs::read(&original_file).unwrap();
    fs::create_dir_all(&fork_dir).unwrap();
    fs::write(&legacy_file, b"legacy fixture: must not be copied or removed").unwrap();
    let legacy_before = fs::read(&legacy_file).unwrap();

    {
        let fork = Database::new(&fork_dir).unwrap();
        assert!(fork.get_all_lockboxes().unwrap().is_empty());
        assert_eq!(fork.get_setting("profile_fixture").unwrap(), None);
        fork.set_setting("profile_fixture", "fork").unwrap();
    }
    {
        let fork = Database::new(&fork_dir).unwrap();
        assert_eq!(
            fork.get_setting("profile_fixture").unwrap().as_deref(),
            Some("fork")
        );
        assert!(fork.get_all_lockboxes().unwrap().is_empty());
    }
    assert_eq!(fs::read(&original_file).unwrap(), original_before);
    assert_eq!(fs::read(&legacy_file).unwrap(), legacy_before);

    // Remove only the exact fixture files and empty directories created above.
    fs::remove_file(fork_file).unwrap();
    fs::remove_file(legacy_file).unwrap();
    fs::remove_file(original_file).unwrap();
    fs::remove_dir(fork_dir).unwrap();
    fs::remove_dir(original_dir).unwrap();
    fs::remove_dir(root).unwrap();
}

#[test]
fn unavailable_or_relative_profile_never_falls_back_to_working_directory() {
    assert!(Database::new(Path::new("relative-lockbox-profile")).is_err());

    let unique = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    let blocked_dir = std::env::temp_dir().join(format!(
        "lockbox-fork-blocked-{}-{unique}",
        std::process::id()
    ));
    fs::write(&blocked_dir, b"a file cannot be used as a data directory").unwrap();
    assert!(Database::new(&blocked_dir).is_err());
    fs::remove_file(blocked_dir).unwrap();
}
