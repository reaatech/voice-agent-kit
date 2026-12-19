---
"@reaatech/voice-agent-core": minor
"@reaatech/voice-agent-stt": minor
"@reaatech/voice-agent-tts": minor
"@reaatech/voice-agent-mcp-client": minor
"@reaatech/voice-agent-telephony": minor
"@reaatech/voice-agent-webrtc": minor
"@reaatech/voice-agent-simulator": minor
"@reaatech/create-voice-agent": minor
---

Modernize all packages to Node 22.18+, pnpm 12.30.1, TypeScript 7, Vitest 5, tsup 9, and current runtime dependencies. Consolidate CI with strict audit, Trivy, CodeQL, export/declaration checks, packed-package tests, Docker verification, OIDC npm publishing with provenance, and GitHub Packages mirroring.

Prevent recording filesystem path traversal by validating session IDs and enforcing storage-root containment. Update the scaffolding CLI to generate projects on the 0.2.0 release line and fix simulator CLI declaration resolution.
