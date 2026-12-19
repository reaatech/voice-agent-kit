# @reaatech/voice-agent-telephony

## 0.2.1

### Patch Changes

- [#153](https://github.com/reaatech/voice-agent-kit/pull/153) [`fedb447`](https://github.com/reaatech/voice-agent-kit/commit/fedb447361eaea08153ba6f0fad96b854fc88be3) Thanks [@reaatech](https://github.com/reaatech)! - Harden MCP response sanitization with linear markup processing and use cryptographically secure WebRTC session identifiers.
- Updated dependencies [[`fedb447`](https://github.com/reaatech/voice-agent-kit/commit/fedb447361eaea08153ba6f0fad96b854fc88be3)]:
  - @reaatech/voice-agent-core@0.2.1

## 0.2.0

### Minor Changes

- [#151](https://github.com/reaatech/voice-agent-kit/pull/151) [`0b62001`](https://github.com/reaatech/voice-agent-kit/commit/0b620014988b7b3649d269095ffee83676a3a77f) Thanks [@reaatech](https://github.com/reaatech)! - Modernize all packages to Node 22.18+, pnpm 12.30.1, TypeScript 7, Vitest 5, tsup 9, and current runtime dependencies. Consolidate CI with strict audit, Trivy, CodeQL, export/declaration checks, packed-package tests, Docker verification, OIDC npm publishing with provenance, and GitHub Packages mirroring.

  Prevent recording filesystem path traversal by validating session IDs and enforcing storage-root containment. Update the scaffolding CLI to generate projects on the 0.2.0 release line and fix simulator CLI declaration resolution.

### Patch Changes

- Updated dependencies [[`0b62001`](https://github.com/reaatech/voice-agent-kit/commit/0b620014988b7b3649d269095ffee83676a3a77f)]:
  - @reaatech/voice-agent-core@0.2.0

## 0.1.1

### Patch Changes

- [`fc15d28`](https://github.com/reaatech/voice-agent-kit/commit/fc15d288db28b6c8b11f5fc8beb1885bba160306) Thanks [@reaatech](https://github.com/reaatech)! - - **@reaatech/voice-agent-stt** (patch): PR [#56](https://github.com/reaatech/voice-agent-kit/issues/56) fixes CI audit failure (issue [#55](https://github.com/reaatech/voice-agent-kit/issues/55)) by pinning ws to ^8.21.0 via pnpm overrides, resolving a real security/dep vulnerability relevant to consumers of the ws dependency.
  - **@reaatech/voice-agent-telephony** (patch): PR [#56](https://github.com/reaatech/voice-agent-kit/issues/56) fixes CI audit failure (issue [#55](https://github.com/reaatech/voice-agent-kit/issues/55)) with a pnpm override pinning ws to ^8.21.0, addressing a security advisory that affects downstream installs.
  - **@reaatech/voice-agent-tts** (patch): PR [#56](https://github.com/reaatech/voice-agent-kit/issues/56) fixes CI audit failure (issue [#55](https://github.com/reaatech/voice-agent-kit/issues/55)) by pinning ws to ^8.21.0 via pnpm overrides, resolving a known vulnerability in the ws WebSocket dependency.
  - **@reaatech/voice-agent-webrtc** (patch): PR [#56](https://github.com/reaatech/voice-agent-kit/issues/56) fixes CI audit failure (issue [#55](https://github.com/reaatech/voice-agent-kit/issues/55)) by pinning ws to ^8.21.0 via pnpm overrides; WebRTC consumers benefit from the patched ws dependency.

- [#56](https://github.com/reaatech/voice-agent-kit/pull/56) [`6a4e057`](https://github.com/reaatech/voice-agent-kit/commit/6a4e057a93481d43f3f9de7f833e9c287a5cf5cc) Thanks [@reaatech](https://github.com/reaatech)! - Fix: CI failing on main: audit

  Closes [#55](https://github.com/reaatech/voice-agent-kit/issues/55)
