# Production integration requirements

## Contact / quote request

Required fields should be minimal: name, one contact method, project category, optional product, project type, and message. Dimensions/options are optional and only where they are relevant/validated. Include clear privacy notice, consent where legally required, server-side validation, rate limit, spam defense, idempotency, server logs without sensitive payload, notification delivery and confirmation state. Never show success before an accepted server response.

## WhatsApp

Use only owner-confirmed canonical international number. Encode message safely and include product identifier, chosen locale and enquiry summary; do not include sensitive data. Test mobile and desktop deep links.

## Newsletter

Do not activate until provider, list owner, consent language, double opt-in policy and unsubscribe handling are specified. The frontend field alone is not a subscription integration.

## Map/social

Use official map pin and official social URLs only. Remove generic Instagram placeholder and unverified address until approved.

## CRM/email

No backend endpoints, mailbox, CRM provider or credentials were verified. Codex must inspect repository/config and identify current integration before making changes. No credentials in Git, frontend bundle or documentation.

## Error states

Handle validation errors, server rejection, rate limiting, offline/timeout, duplicate submission and notification failure. Maintain entered form data where safe; provide alternate verified contact details if endpoint is unavailable.
