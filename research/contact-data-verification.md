# Contact data verification

**Status: unresolved; no contact field is production-approved by this audit.**

| Field | Public-site observation | Action |
|---|---|---|
| Header/product WhatsApp | `+994 70 238 66 38`; product link uses `https://wa.me/994702386638?...` | Confirm ownership, correct number, working WhatsApp Business profile and consent to publish. |
| Footer/contact phone | A different malformed-looking value appears as `+099 532 01 01` / `+0995320101` | Do not normalize by guessing. Ask company owner for canonical phone. |
| Email | Cloudflare-protected mailto link; rendered address not recovered reliably | Ask owner/admin for public enquiries email. |
| Address | Third-party directory suggestion: Ziya Bunyadov Avenue 67a, Baku; not verified as official site address | Confirm exact postal address, entrance, map pin, opening hours and whether visits are accepted. |
| Instagram | Link opens generic `https://www.instagram.com/` | Ask for exact official account/profile URL or remove icon until confirmed. |
| Other social channels | No authoritative profile identity confirmed in this pass | Owner to provide official URLs. |
| Form recipient | Not identified | Confirm whether leads go to email, CRM, WhatsApp or backend dashboard; provide test access. |

## Production blockers

- Do not display competing phone numbers.
- Do not create a guessed email address from the domain.
- Do not use the third-party suggested location as verified address.
- Do not prefill WhatsApp URL with unconfirmed contact details.
- Test a real contact submission end-to-end before launch, including notification delivery and spam handling.
