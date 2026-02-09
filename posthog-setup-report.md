# PostHog post-wizard report

The wizard has completed a deep integration of your DevEvent project. PostHog has been configured using the modern `instrumentation-client.ts` approach for Next.js 16.x, with a reverse proxy setup to improve tracking reliability. Three key user engagement events have been instrumented to track user interactions with the explore button, event cards, and navigation links.

## Integration Summary

- **PostHog SDK**: `posthog-js` installed and initialized via `instrumentation-client.ts`
- **Reverse Proxy**: Configured in `next.config.ts` to route PostHog requests through `/ingest/*` endpoints
- **Environment Variables**: Set up in `.env.local` with `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`
- **Exception Capture**: Enabled for automatic error tracking
- **Pageview Tracking**: Automatic via PostHog defaults ('2025-11-30')

## Events Implemented

| Event Name | Description | File |
|------------|-------------|------|
| `explore_events_clicked` | User clicked the 'Explore DevEvents' button on the homepage | `components/ExplorerBtn.tsx` |
| `event_card_clicked` | User clicked on an event card to view event details | `components/EventCard.tsx` |
| `nav_link_clicked` | User clicked a navigation link (Home, Events, or Create Event) | `components/Navbar.tsx` |

## Event Properties

### `explore_events_clicked`
- `button_location`: Location of the button (e.g., "homepage_hero")

### `event_card_clicked`
- `event_title`: Title of the clicked event
- `event_slug`: URL slug of the event
- `event_location`: Location of the event
- `event_date`: Date of the event
- `event_time`: Time of the event

### `nav_link_clicked`
- `link_name`: Name of the clicked link (logo, home, events, create_event)
- `link_location`: Location of the link (navbar)

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard
- Analytics basics: <POSTHOG_DASHBOARD_URL>

### Insights
- Explore Events Button Clicks: <POSTHOG_INSIGHT_URL_EXPLORE_EVENTS_BUTTON_CLICKS> - Tracks explore button engagement over time
- Event Card Clicks: <POSTHOG_INSIGHT_URL_EVENT_CARD_CLICKS> - Tracks event card interactions over time
- Navigation Link Clicks: <POSTHOG_INSIGHT_URL_NAVIGATION_LINK_CLICKS> - Tracks navigation patterns by link name
- Event Discovery Funnel: <POSTHOG_INSIGHT_URL_EVENT_DISCOVERY_FUNNEL> - Conversion funnel from pageview to event card click
- Popular Events by Clicks: <POSTHOG_INSIGHT_URL_POPULAR_EVENTS_BY_CLICKS> - Pie chart showing which events receive the most interest

Note: Full PostHog dashboard/insight URLs (including project/insight IDs) are intentionally not committed to this repo. Store the real links in a private/internal document (e.g., team wiki or password manager note) and replace the placeholders above locally.

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/posthog-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
