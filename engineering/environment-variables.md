# Environment variables

The exact variable names must match the repository and selected backend. This is a safe starter template only; do not paste real secrets into this file.

See root `.env.example`. No credentials or endpoint values have been invented. Codex must document each required variable, purpose, whether it is public/server-only, and deployment configuration source. Validate required values at server startup and fail with a clear configuration message, never by leaking secret contents.
