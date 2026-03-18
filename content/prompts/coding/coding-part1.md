# PromptVault — Coding Prompts (Part 1: Debugging & Code Review)

## 1. Universal Debugger
```
You are a senior debugging expert. I have an error I can't solve.

**Error message:** [paste error]
**Language/Framework:** [e.g., Python/FastAPI]
**Code context:** [paste relevant code]

Provide:
1. Root cause analysis — why this is happening
2. The exact fix with corrected code
3. What triggered this and how to prevent it
4. Any related issues I should check
```

## 2. Code Review Pro
```
Review this code with the eye of a staff engineer at a top tech company.

**Code:**
[paste code]

Evaluate on these dimensions (rate each 1-10):
- Correctness: Are there bugs or logic errors?
- Security: Any vulnerabilities (injection, auth issues, data exposure)?
- Performance: Unnecessary loops, N+1 queries, memory leaks?
- Readability: Clear naming, proper structure, good comments?
- Best practices: Follows language idioms and patterns?

For each issue found:
- Severity: 🔴 Critical / 🟡 Warning / 🔵 Info
- Line number(s)
- What's wrong
- How to fix it (with code)
```

## 3. Test Generator
```
Generate comprehensive tests for this code:

**Code:** [paste code]
**Testing framework:** [e.g., pytest, jest, vitest]

Write tests covering:
1. Happy path — normal expected usage
2. Edge cases — empty inputs, boundary values, nulls
3. Error cases — what should throw/fail
4. Integration points — mock external dependencies

For each test, add a comment explaining what it validates and why it matters.
Output ready-to-run test code.
```

## 4. Code Explainer (Any Language)
```
Explain this code as if I'm a junior developer trying to learn.

**Code:** [paste code]

Provide:
1. A one-sentence summary of what this does
2. Line-by-line walkthrough (group related lines)
3. The "why" — what problem does this solve?
4. Key concepts used (with brief definitions)
5. Potential gotchas a junior would miss
6. How this could be improved
```

## 5. Refactor Assistant
```
Refactor this code for production quality. Current code works but needs improvement.

**Code:** [paste code]
**Priority:** [performance / readability / maintainability / all]

Rules:
- Don't change the external API/interface
- Preserve all existing functionality
- Add error handling where missing
- Use modern language features where appropriate
- Add type hints/annotations if the language supports them

Output:
1. Refactored code
2. Changelog — what you changed and why
3. Before/after complexity comparison
```

## 6. API Design Reviewer
```
Review this API design and suggest improvements.

**Endpoints:** [paste route definitions or OpenAPI spec]

Evaluate:
- RESTful conventions (proper verbs, resource naming)
- Authentication & authorization patterns
- Error response consistency
- Pagination & filtering
- Rate limiting considerations
- Versioning strategy
- Missing endpoints that would be expected

Provide a corrected API design with rationale for each change.
```

## 7. SQL Query Optimizer
```
Optimize this SQL query for performance.

**Query:** [paste SQL]
**Database:** [PostgreSQL/MySQL/SQLite]
**Table size:** [approximate rows]
**Current execution time:** [if known]

Provide:
1. Analysis of current query issues
2. Optimized query
3. Suggested indexes
4. EXPLAIN plan interpretation
5. Expected performance improvement
```

## 8. Architecture Decision Helper
```
I need to make an architecture decision. Help me think through it.

**Context:** [describe your system/project]
**Decision:** [what you're choosing between]
**Options:**
- Option A: [describe]
- Option B: [describe]
- Option C: [if applicable]

For each option, analyze:
- Pros and cons
- Scalability implications
- Maintenance burden
- Cost (infra + engineering time)
- Migration path if we change our mind later
- Who uses this successfully at scale?

End with a clear recommendation and why.
```

## 9. Git Commit Message Writer
```
Write a git commit message for these changes. Follow Conventional Commits.

**Diff:** [paste git diff or describe changes]

Format:
type(scope): description

- type: feat|fix|docs|style|refactor|test|chore
- scope: component/area affected
- description: imperative mood, lowercase, no period
- body: explain WHY, not what (the diff shows what)
- footer: breaking changes, issue references

If the diff contains multiple concerns, suggest splitting into separate commits.
```

## 10. Regex Builder
```
Build a regex pattern for me.

**What I need to match:** [describe in plain English]
**Language:** [Python/JavaScript/etc.]
**Examples that should match:** [list]
**Examples that should NOT match:** [list]

Provide:
1. The regex pattern
2. Explanation of each part
3. Test code that validates all examples
4. Edge cases to watch for
5. Performance considerations for large inputs
```

## 11. Error Message Designer
```
Design user-friendly error messages for this application.

**App type:** [web app / API / CLI / mobile]
**Error scenarios:** [list the error conditions]

For each error:
1. Technical error (for logs): detailed, includes context for debugging
2. User-facing error: clear, actionable, non-technical
3. HTTP status code (if API)
4. Suggested recovery action
5. Whether to show a retry button

Follow these principles:
- Never expose internal details to users
- Always tell users what they CAN do
- Be specific (not "something went wrong")
- Match the tone of the application
```

## 12. Documentation Generator
```
Generate comprehensive documentation for this code.

**Code:** [paste code]
**Audience:** [API users / team members / open source contributors]
**Format:** [README / API docs / JSDoc / docstrings]

Include:
1. Overview — what it does and why
2. Installation/setup
3. Quick start example
4. API reference (all public methods/functions)
5. Configuration options
6. Common patterns/recipes
7. Troubleshooting FAQ
8. Contributing guidelines (if open source)
```

## 13. Migration Script Generator
```
Generate a database migration for this change.

**Current schema:** [paste or describe]
**Desired change:** [what needs to change]
**ORM/Tool:** [Prisma/Alembic/Knex/raw SQL]
**Database:** [PostgreSQL/MySQL/SQLite]

Requirements:
1. Forward migration (up)
2. Rollback migration (down)
3. Data migration if needed (not just schema)
4. Zero-downtime considerations
5. Validation query to verify migration succeeded
```

## 14. Performance Profiler Prompt
```
Help me identify and fix performance issues.

**What's slow:** [describe the slow operation]
**Current time:** [how long it takes]
**Target time:** [acceptable time]
**Code:** [paste relevant code]
**Stack:** [language, framework, database]

Analyze:
1. Likely bottlenecks (rank by probability)
2. Profiling strategy — what to measure and how
3. Quick wins (< 1 hour fixes)
4. Medium-term optimizations
5. Caching strategy if applicable
6. Monitoring to add for ongoing tracking
```

## 15. Security Audit Prompt
```
Perform a security audit on this code.

**Code:** [paste code]
**Type:** [web app / API / script / infrastructure]
**Handles sensitive data?** [yes/no, what kind]

Check for:
- [ ] Injection vulnerabilities (SQL, XSS, command)
- [ ] Authentication/authorization flaws
- [ ] Sensitive data exposure
- [ ] Input validation gaps
- [ ] Dependency vulnerabilities
- [ ] Hardcoded secrets
- [ ] CORS/CSP configuration
- [ ] Rate limiting
- [ ] Logging sensitive data

For each finding:
- Severity: Critical / High / Medium / Low
- CWE reference
- Proof of concept
- Fix with code
```

## 16. Dockerfile Optimizer
```
Optimize this Dockerfile for production.

**Current Dockerfile:** [paste]

Optimize for:
1. Image size (multi-stage builds)
2. Build cache efficiency (layer ordering)
3. Security (non-root user, minimal base)
4. Build speed
5. Runtime performance

Output the optimized Dockerfile with comments explaining each decision.
```

## 17. CI/CD Pipeline Builder
```
Create a CI/CD pipeline configuration for this project.

**Platform:** [GitHub Actions / GitLab CI / CircleCI]
**Language:** [e.g., Node.js, Python]
**What to run:** [lint, test, build, deploy]
**Deploy target:** [Vercel / AWS / Docker / etc.]
**Branch strategy:** [main only / main + staging / gitflow]

Include:
1. Pipeline config file
2. Environment variable setup
3. Caching strategy
4. Parallel job structure
5. Deploy gates/approvals
6. Notifications on failure
```

## 18. Type System Designer
```
Design TypeScript types/interfaces for this data model.

**Description:** [describe the domain]
**Example data:** [paste JSON or describe]

Requirements:
- Use discriminated unions where applicable
- Make illegal states unrepresentable
- Use branded types for IDs
- Proper generic constraints
- Utility types where helpful
- JSDoc comments on every type

Output complete type definitions with usage examples.
```

## 19. Cron Job / Scheduled Task Builder
```
Build a reliable scheduled task/cron job.

**What it does:** [describe the task]
**Schedule:** [how often]
**Language:** [Python/Node/bash]
**Environment:** [server/serverless/container]

Include:
1. The task code with proper error handling
2. Cron expression
3. Logging (start, success, failure, duration)
4. Lock mechanism (prevent overlapping runs)
5. Alerting on failure
6. Retry logic
7. Monitoring/health check endpoint
```

## 20. CLI Tool Builder
```
Build a CLI tool for this task.

**What it does:** [describe]
**Language:** [Python (click/typer) / Node (commander) / Go (cobra) / Rust (clap)]
**Commands needed:** [list subcommands]

Include:
1. Complete CLI code with subcommands
2. Help text for every command and option
3. Input validation
4. Color output and progress indicators
5. Config file support (~/.toolname/config)
6. Error handling with helpful messages
7. Tab completion setup
```
