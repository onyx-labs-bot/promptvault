# PromptVault — Coding Prompts (Part 2: Building & Shipping)

## 21. Full-Stack Feature Builder
```
Build this feature end-to-end.

**Feature:** [describe what it does]
**Stack:** [e.g., Next.js + Prisma + PostgreSQL]
**Current codebase context:** [describe existing patterns]

Build:
1. Database schema changes (migration)
2. Backend API routes/endpoints
3. Frontend components
4. Form validation (client + server)
5. Error states and loading states
6. Tests for critical paths

Follow the existing codebase patterns. Don't introduce new libraries without justification.
```

## 22. Landing Page from Scratch
```
Build a high-converting landing page.

**Product:** [name and one-line description]
**Target audience:** [who is this for]
**Key benefit:** [the #1 thing they get]
**Price:** [pricing info]

Build with Next.js + Tailwind CSS. Include:
1. Hero section with headline, subhead, CTA
2. Social proof (testimonial cards)
3. Feature/benefit grid (3-6 items)
4. Pricing section
5. FAQ accordion
6. Email capture form
7. Footer

Design: Dark theme, modern, premium feel. Mobile-first.
Output all files needed to deploy to Vercel.
```

## 23. REST API Builder
```
Build a complete REST API.

**Resource:** [e.g., "users", "products"]
**Fields:** [list all fields with types]
**Framework:** [Express/FastAPI/Hono/etc.]
**Database:** [PostgreSQL/MongoDB/SQLite]
**Auth:** [JWT/API key/none]

Build:
1. All CRUD endpoints
2. Input validation
3. Error handling middleware
4. Authentication middleware
5. Pagination, filtering, sorting
6. Rate limiting
7. OpenAPI/Swagger documentation
8. Database schema + seed data
```

## 24. WebSocket Real-Time Feature
```
Build a real-time feature using WebSockets.

**What's real-time:** [chat / notifications / live updates / collaboration]
**Stack:** [e.g., Node.js + Socket.io / Next.js + Pusher]
**Scale requirements:** [single server / multi-server]

Build:
1. Server-side WebSocket handler
2. Client-side connection manager with reconnection
3. Event types and message schemas
4. Room/channel management
5. Connection state UI (connected/reconnecting/offline)
6. Fallback for failed connections
7. Rate limiting on messages
```

## 25. OAuth Integration
```
Implement OAuth 2.0 authentication.

**Provider:** [Google/GitHub/Discord/Twitter]
**Framework:** [Next.js/Express/etc.]
**What to store:** [user profile, access token, refresh token]

Build:
1. OAuth flow (authorization URL → callback → token exchange)
2. Session management
3. User creation/linking on first login
4. Token refresh logic
5. Logout/revoke
6. Protected route middleware
7. Frontend login/logout buttons
8. Error handling for each failure mode
```

## 26. Stripe Integration
```
Integrate Stripe payments.

**Type:** [one-time / subscription / both]
**Products:** [list products with prices]
**Framework:** [Next.js/Express/etc.]

Build:
1. Stripe checkout session creation
2. Webhook handler for payment events
3. Customer portal for subscription management
4. Success/cancel pages
5. Database updates on payment
6. Email notifications on purchase
7. Handling failed payments and retries
8. Testing with Stripe test mode
```

## 27. Email System Builder
```
Build a transactional email system.

**Provider:** [Resend/SendGrid/Postmark/SES]
**Email types needed:** [welcome, receipt, reset password, notification, etc.]

Build:
1. Email service module with provider abstraction
2. HTML email templates (responsive, dark mode compatible)
3. Template rendering with dynamic data
4. Send queue with retry logic
5. Unsubscribe handling
6. Email verification flow
7. Template preview endpoint (for development)
```

## 28. File Upload System
```
Build a file upload system.

**Storage:** [S3/Cloudflare R2/local]
**File types:** [images/documents/any]
**Max size:** [e.g., 10MB]
**Framework:** [Next.js/Express]

Build:
1. Upload endpoint with presigned URLs
2. File validation (type, size, content scanning)
3. Image processing (resize, thumbnail generation)
4. Progress tracking on frontend
5. Drag-and-drop UI component
6. File management (list, delete, rename)
7. CDN URL generation
8. Cleanup of orphaned files
```

## 29. Search Implementation
```
Build a search feature.

**What's searchable:** [describe content types]
**Engine:** [PostgreSQL full-text / Elasticsearch / Algolia / Meilisearch]
**Requirements:** [fuzzy matching, filters, autocomplete]

Build:
1. Search index setup and sync
2. Search API endpoint
3. Query parsing (handle typos, synonyms)
4. Filters and faceted search
5. Autocomplete/suggestions
6. Search results UI with highlighting
7. Analytics (what people search for)
8. Relevance tuning
```

## 30. Background Job System
```
Build a background job processing system.

**Jobs needed:** [list job types and what they do]
**Queue:** [Redis/BullMQ/SQS/in-memory]
**Framework:** [Node.js/Python]

Build:
1. Job queue setup with named queues
2. Job producer (enqueue from API)
3. Job consumer/worker
4. Retry logic with exponential backoff
5. Dead letter queue for failed jobs
6. Job progress tracking
7. Dashboard/monitoring endpoint
8. Graceful shutdown handling
9. Scheduled/recurring jobs
```

## 31. Caching Layer
```
Add a caching layer to this application.

**What to cache:** [API responses / database queries / computed results]
**Cache store:** [Redis / in-memory / CDN]
**Current bottleneck:** [describe what's slow]

Build:
1. Cache service with get/set/invalidate
2. Cache key strategy (consistent, predictable)
3. TTL configuration per cache type
4. Cache invalidation on data changes
5. Cache warming on startup
6. Cache hit/miss monitoring
7. Fallback when cache is down
8. Stale-while-revalidate pattern where appropriate
```

## 32. Logging & Monitoring Setup
```
Set up production logging and monitoring.

**Application:** [describe your app]
**Stack:** [Node.js/Python/etc.]
**Hosting:** [Vercel/AWS/VPS/Docker]

Build:
1. Structured logging (JSON format)
2. Log levels (error/warn/info/debug)
3. Request logging middleware (method, path, status, duration)
4. Error tracking with stack traces
5. Health check endpoint
6. Key metrics to track
7. Alert rules (what triggers an alert)
8. Dashboard layout (what to show)
```

## 33. Data Validation Library
```
Build a validation layer for this data model.

**Data model:** [describe or paste schema]
**Library:** [Zod / Yup / Joi / Pydantic]

Build:
1. Schema definitions with all constraints
2. Custom validators for domain rules
3. Error message customization
4. Nested object validation
5. Array validation with item schemas
6. Conditional validation (field A required if field B = X)
7. Transform/coerce (string to number, trim whitespace)
8. Reusable schema compositions
```

## 34. Internationalization (i18n) Setup
```
Add multi-language support to this application.

**Framework:** [Next.js / React / Vue]
**Languages:** [list target languages]
**Content to translate:** [UI text / content / both]

Build:
1. i18n configuration
2. Translation file structure
3. Language switcher component
4. URL-based locale routing
5. Date/number formatting per locale
6. Pluralization rules
7. Right-to-left (RTL) support if needed
8. Translation workflow (how to add new strings)
```

## 35. A/B Testing Setup
```
Implement A/B testing for this feature.

**What to test:** [describe variants]
**Framework:** [Next.js / React]
**Analytics:** [Vercel Analytics / Mixpanel / PostHog / custom]

Build:
1. Experiment configuration system
2. Variant assignment (consistent per user)
3. Feature flag component
4. Event tracking for conversions
5. Results dashboard
6. Statistical significance calculator
7. Automatic winner deployment
```
