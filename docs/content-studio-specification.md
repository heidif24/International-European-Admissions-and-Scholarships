# Content Studio and editorial automation

## Purpose
The Content Studio is the operating centre for the public knowledge journal and daily social media publishing. It must help one administrator run a consistent, evidence-led publishing operation without editing code.

## Three daily publishing slots
Default schedule is configurable and stored in the business timezone:
- Morning: scholarship, funding or application opportunity.
- Afternoon: practical explainer on tuition, living costs, country comparisons, admissions or documents.
- Evening: engagement-led educational post, myth check, checklist, question or short case-neutral tip.

Generate a seven-day rolling queue (21 proposed posts) and top up the queue daily. This is a target cadence, not a promise to publish three items regardless of quality. If a timely claim cannot be verified, replace it with an evergreen educational post.

## Workflow
1. Topic discovery from approved country, institution and funding-provider sources.
2. Source capture: canonical URL, publisher, page title, retrieval timestamp, relevant intake, country, programme/degree level, deadline and source status.
3. Verification: source is official or clearly labelled secondary; confirm current cycle, eligibility, amount/coverage, deadline, application route and availability.
4. Article draft: headline, summary, body, category, tags, SEO title/description, featured image brief, source list, author/editor, publish status and review date.
5. Social derivatives: create platform-specific versions (Facebook, Instagram caption, LinkedIn, X where enabled), hook, CTA, hashtags, image/creative brief and destination URL.
6. Human approval: time-sensitive claims and all scholarship/deadline/fee/immigration content require explicit review before publication.
7. Publication: copy-ready content by default; native social publishing integrations are optional and must be separately connected and tested.
8. Monitoring: record published URL, date, platform, clicks/engagement when available and follow-up action.

## Admin dashboard screens
- Today: three slots, queue health, items awaiting approval, expired items, failed research jobs.
- Calendar: week/month view, drag/reorder, status and channel filters.
- Draft studio: edit article, edit each platform variant, copy text, preview link, attach image brief and source citations.
- Research inbox: candidate opportunities and source evidence, with duplicate detection.
- Articles: draft, review, scheduled, published, expired, archived.
- Sources: official domains, last checked, review interval and source reliability.
- Templates: platform tone, CTA, hashtags, recurring series and brand voice.
- Settings: publishing slots/timezone, target countries, platforms, topics, weekly cadence, automation pause and notifications.
- Analytics: posts prepared/approved/published, website visits, link clicks, engagement and enquiry conversions where tracking consent permits.

## Data model
Content item: id, type (article/social), title, slug, category, status, body, excerpt, SEO fields, featured image, createdAt, updatedAt, authorId, reviewerId, publishedAt, scheduledAt, locale, tags, linkedArticleId.
Source: id, canonicalUrl, domain, publisher, title, retrievedAt, lastVerifiedAt, reviewDueAt, sourceType, country, intake, notes, status.
Social variant: id, contentItemId, platform, postText, hook, CTA, hashtags, destinationUrl, creativeBrief, status, scheduledAt, publishedAt, publishedUrl, metrics.
Research run: id, startedAt, completedAt, topics, sourcesFound, itemsCreated, status, error, retryCount.
Editorial slot: id, localDate, localTime, timezone, theme, contentItemId, status, approvedBy, approvedAt.
Audit event: actor, action, entityType, entityId, timestamp, before/after summary.

## Automation rules
- Use the Europe/Lagos timezone initially; administrator can change it in settings.
- Prepare 21 draft slots for the next seven days; run a daily top-up if the queue falls below configured threshold.
- Avoid near-duplicate topics within a configurable period.
- Rotate country, funding, finance, application and engagement themes to avoid repetitive sales posts.
- Prefer evergreen material when no fresh official opportunity is confirmed.
- A time-sensitive item must have a live official source, current cycle, exact deadline and last-verified timestamp.
- Automatically mark time-sensitive content as needs-review at its reviewDueAt; never silently leave it as current.
- If an official page is inaccessible, contradictory or ambiguous, do not publish the claim; send it to the research inbox.
- All generated content is draft-only until approved by an authorised administrator.
- Every run is idempotent, logged, bounded in retries and recoverable from the dashboard.
- Global pause stops research generation, scheduling and outbound publishing independently.

## Trust and compliance
- Never invent scholarships, deadlines, tuition fees, eligibility, admission chances or immigration rules.
- Do not imply that Northstar awards funding, controls admissions or can secure a visa.
- Distinguish a university scholarship, government award, external grant and tuition discount.
- Display the official source and last-verified date on each time-sensitive opportunity.
- Clearly mark sponsored, affiliate or promotional content.
- Provide correction and expiry controls; preserve an audit trail when published information changes.
- Collect analytics only with appropriate privacy notices and consent where required.
- Social publishing API credentials are server-only and use least-privilege scopes.
- No auto-publishing of time-sensitive claims without human approval.

## Acceptance tests
- Generates exactly three suggested slots per day when enabled, without forcing publication.
- Each scholarship post links to a verified official page and includes cycle/deadline metadata.
- Duplicates are detected and suppressed.
- Expired or stale opportunities are hidden from public listing and flagged in the admin queue.
- A failed research provider does not publish partial/unverified content.
- Approval, rejection, edits, copying and manual rescheduling are audited.
- Pausing one channel does not accidentally pause unrelated business workflows.
- The admin can operate the complete content lifecycle without code changes.
