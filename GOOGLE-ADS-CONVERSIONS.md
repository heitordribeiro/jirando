# Google Ads lead conversion events

The site sends one Google Tag Manager `dataLayer` custom event named `jirando_conversion`. The event has a `conversion_type` parameter and does not include form field values or other personal information.

| `conversion_type` | When it fires |
| --- | --- |
| `form_submit` | After EmailJS confirms that the contact form was sent successfully; the visitor is then redirected to `/forms/thanks/` |
| `whatsapp_click` | When a visitor clicks a `wa.me` or WhatsApp API link |
| `email_click` | When a visitor clicks a `mailto:` link |
| `schedule_click` | When a visitor clicks a Calendly link |

The event also includes `language`, `page_path`, and `link_url`.

## Connect events to Google Ads

In the GTM container already installed on the site (`GTM-55TB9CGJ`):

1. Create a Data Layer Variable named `conversion_type` with Data Layer Variable Name `conversion_type`.
2. Create a Custom Event trigger for `jirando_conversion`, then filter it by `conversion_type` for each lead action.
3. Add a Google Ads Conversion Tracking tag for each Google Ads conversion action, using the conversion ID and label supplied by that Ads action. Attach the corresponding filtered trigger.
4. Preview each flow in GTM, then publish the container and verify the conversions in Google Ads diagnostics.

The repository contains the GTM container ID, but no Google Ads conversion IDs or labels. Those values must come from the Google Ads conversion actions in the account associated with `hdrsolucoesemti@gmail.com`. Do not use `htrdnz92@gmail.com`.

For Google Ads setup flows that count a page visit as form success, use `https://www.jirando.com/forms/thanks/` as the success page. Do not use `/forms/`, because it is the form landing page and visits there are not completed leads.

`whatsapp_click`, `email_click`, and `schedule_click` measure clicks that indicate contact intent. A Calendly link click does not confirm that an appointment was booked; that requires Calendly booking confirmation tracking.
