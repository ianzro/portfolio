# Tracking

Events go through `track()` in `lib/analytics.ts`. That helper no-ops unless the host is `ianzro.com` or `www.ianzro.com`, and it uses the existing gtag path so Consent Mode v2 Advanced still applies (cookieless pings when `analytics_storage` is denied).

GA4 collects `session_start` and campaign tags (`utm_source`, `utm_medium`, `utm_campaign`, and the rest) itself. Internal links keep the current query string. Nothing strips UTMs.

Property: `G-N9QD4TJ3D2`.

## Funnel

```
session_start
  → section_view (section=offers)  or  scroll_depth (percent=50)
  → cta_click
  → form_start
  → generate_lead
```

`form_submit_error` is a side path off the form. `contact_email_click` is the mailto fallback.

## Events

| Event | Params | When |
| --- | --- | --- |
| `session_start` | (GA automatic) | New session |
| `section_view` | `section` | Once per page load, when a named section is 50% visible (or fills 50% of the viewport if the section is taller than the screen) |
| `scroll_depth` | `percent` | Once each at 25, 50, 75, 90. Not GA's reserved `scroll` |
| `cta_click` | `location` | Primary and offer CTAs |
| `form_start` | — | First focus or change on the contact form |
| `generate_lead` | — | Web3Forms returns success |
| `form_submit_error` | `reason` | Submit blocked or failed. Never includes the message text or email |
| `contact_email_click` | — | Mailto link |
| `outbound_click` | `destination` | LinkedIn or GitHub (or another external host) |

### `section`

Home: `hero`, `proof`, `offers`, `about`, `contact`

Service pages: `hero`, `proof`, `sample_report`, `contact`

Profile: `profile_intro`, `profile_work`, `profile_stack`

### `cta_click` `location`

`nav`, `nav_mobile`, `hero`, `sticky_mobile`, `offers_ai-app-rescue`, `offers_legacy-modernization`, `about_profile`, `profile`, `service_ai-app-rescue`, `service_legacy-modernization`, `not_found`

### `form_submit_error` `reason`

`validation`, `captcha`, `network`, `server`

### `outbound_click` `destination`

`linkedin`, `github`, or the hostname. There is a LinkedIn link in the footer and on `/profile`. GitHub fires the same event if a `github.com` link is added.
