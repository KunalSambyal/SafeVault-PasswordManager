# SafeVault

Offline Android password manager built with React Native, Expo, TypeScript, SQLite, and a small Kotlin native module. Network permissions (`INTERNET`, `ACCESS_NETWORK_STATE`) are blocked in the manifest, so everything stays on the device.

## Download

Download latest .apk file from [release page](https://github.com/KunalSambyal/SafeVault-PasswordManager/releases)

## Highlights

- **Envelope encryption** — AES-256-GCM with a random 256-bit DEK, wrapped by PBKDF2-HMAC-SHA256 (master password) and a 12-word BIP-39 recovery phrase.
- **3-slot rotating local backups** — automatically rotates `backup_v1.json`, `backup_v2.json`, and `backup_v3.json` before every write or delete, with one-tap restore in Settings.
- **Encrypted cross-device migration** — export/import vaults as password-protected AES-256-GCM JSON files (supports merge, replace, or fresh-vault setup).
- **Android hardening** — blocked network permissions, `FLAG_SECURE` against screenshots/recents preview, and a custom Kotlin module using `EXTRA_IS_SENSITIVE` to mask copied passwords on Android 13+ and Gboard.
- **Biometrics & auto-lock** — optional biometric gate for copying passwords, background auto-lock timeout (`Immediate` / `1m` / `5m` / `15m`), and 30-second reveal timer.
- **Everyday vault features** — account grouping with suggestion pills, pin-to-top, sorting, multi-select batch delete, search with quick clear, password/passphrase generator, eye toggles, whitespace stripping, and dark/light themes.

## How It Works

### Encryption

Passwords are encrypted with a random Data Encryption Key (DEK) instead of the master password directly:

```text
Master password -> PBKDF2-HMAC-SHA256 (10k iters, 32B salt) -> KEK --AES-256-GCM--> wrapped DEK
12-word phrase  -> BIP-39 seed -> SHA-256 -> recovery KEK          --AES-256-GCM--> wrapped DEK
DEK --AES-256-GCM (12B IV, 16B tag)--> stored password
```

Resetting the master password only re-wraps the DEK — credential rows don't need to be rewritten. While unlocked, the DEK lives in memory and is cached in Android Keystore (`expo-secure-store`) for biometric unlock.

### Storage & Backups

- SQLite (`expo-sqlite`) runs in WAL mode with foreign keys enabled and indexed columns (`identity`, `label`, `is_pinned`). Schema changes run non-destructively on open.
- Before any add, edit, delete, or import, SafeVault rotates three JSON snapshots in app storage: drops `v3`, shifts `v2 -> v3` and `v1 -> v2`, and writes the current state to `v1`. Restoring a slot snapshots the current state first.

### Export & Import

- **Export:** decrypts entries under the active DEK, re-encrypts them with a separate backup password (PBKDF2 + AES-256-GCM), and hands the file off via Android's share sheet.
- **Import:** streams Android `content://` URIs into temp cache before reading (pausing auto-lock while the system picker is open). Existing vaults can merge by `(identity, label)` or replace all entries; fresh installs set up a new DEK and recovery phrase.

### Native Android Pieces

- `app/plugins/withFlagSecure.js` — injects `FLAG_SECURE` into `MainActivity.onCreate`.
- `app/plugins/withArchitectureFilter.js` — strips emulator ABIs and builds only `armeabi-v7a` and `arm64-v8a`.
- `app/modules/sensitive-clipboard/` — local Kotlin Expo module setting `ClipDescription.EXTRA_IS_SENSITIVE` (with API < 33 string fallback) so copied passwords stay masked in the OS preview and out of Gboard history. Falls back to `expo-clipboard` in Expo Go.

_(Note: Android doesn't let third-party apps clear OEM keyboard clipboard history, and older Samsung Keyboard versions may ignore `EXTRA_IS_SENSITIVE`.)_

## Tech Stack

React Native 0.86 · Expo 57 · TypeScript · Kotlin · `expo-sqlite` · `expo-secure-store` · `@noble/ciphers` · `@noble/hashes` · `@scure/bip39`

## Structure

```text
app/
  modules/sensitive-clipboard/   Kotlin module for EXTRA_IS_SENSITIVE
  plugins/                       FLAG_SECURE and ABI filter plugins
  src/
    components/                  Modals, PasswordInput, Icons, drawer
    crypto/                      AES-GCM, PBKDF2, BIP-39, envelope
    db/                          SQLite setup, migrations, queries
    hooks/                       VaultProvider (unlock/lock, session DEK)
    screens/                     Onboarding, Unlock, Dashboard, LabelVault, Add/Edit
    utils/                       Rotating backups, export/import, clipboard, settings
```
