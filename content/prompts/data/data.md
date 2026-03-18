# PromptVault — Data & Analytics Prompts

## 1. Data Analysis Assistant
```
Analyze this dataset and find insights.

**Data:** [paste CSV/JSON sample or describe the dataset]
**Fields:** [list columns with types]
**Business context:** [what this data represents]
**Questions to answer:** [what you want to learn]

Provide:
1. Summary statistics (mean, median, mode, std dev for numerical)
2. Distribution analysis (any skew, outliers?)
3. Top 5 insights (non-obvious patterns)
4. Correlations between variables
5. Trends over time (if temporal data)
6. Segments/clusters identified
7. Anomalies or data quality issues
8. Visualization recommendations (which chart for each insight)
9. Code to reproduce the analysis (Python/pandas)
10. Next questions to investigate
```

## 2. SQL Query Builder
```
Write SQL queries for this analysis.

**Database:** [PostgreSQL / MySQL / SQLite / BigQuery]
**Tables:** [describe schema or paste CREATE statements]
**Analysis needed:** [describe what you want to know]

Provide:
1. The query with clear formatting and comments
2. Expected output structure
3. Performance notes (will this be slow on large tables?)
4. Index recommendations
5. Alternative approaches if the query is complex
6. Common modifications (change date range, add filters)
```

## 3. Dashboard Metrics Definer
```
Define the right metrics for this dashboard.

**Business type:** [SaaS / e-commerce / marketplace / content]
**Stage:** [early / growth / mature]
**Audience:** [CEO / product team / marketing / investors]

Define:
1. North Star metric (the ONE number that matters most)
2. Primary metrics (5-7 key numbers)
3. For each metric:
   - Definition (precise, no ambiguity)
   - Formula/calculation
   - Data source
   - Update frequency
   - Good/bad thresholds
   - What action to take when it's trending wrong
4. Vanity metrics to AVOID (and why they're misleading)
5. Dashboard layout recommendation
```

## 4. A/B Test Calculator
```
Help me design and analyze this A/B test.

**What I'm testing:** [describe the change]
**Current conversion rate:** [baseline %]
**Minimum detectable effect:** [smallest improvement that matters]
**Daily traffic:** [visitors per day to this page/feature]

Calculate:
1. Required sample size per variant
2. Expected test duration
3. Statistical significance threshold (and why)
4. Power analysis
5. How to segment results (device, source, new vs returning)
6. Guardrail metrics to watch
7. When to call the test (stopping rules)
8. How to analyze results (code or tool steps)
9. Common mistakes to avoid
```

## 5. Data Pipeline Designer
```
Design a data pipeline for this use case.

**Source data:** [where data comes from]
**Destination:** [where it needs to go]
**Volume:** [how much data, how often]
**Latency requirement:** [real-time / near-real-time / batch]
**Budget:** [infrastructure budget]

Design:
1. Architecture diagram (text-based)
2. ETL/ELT strategy
3. Tool selection with rationale
4. Data quality checks at each stage
5. Error handling and retry logic
6. Monitoring and alerting
7. Backfill strategy
8. Schema evolution handling
9. Cost estimation
10. Implementation steps (prioritized)
```

## 6. Spreadsheet Formula Expert
```
Build these spreadsheet formulas.

**Tool:** [Google Sheets / Excel]
**Data layout:** [describe your sheet structure]
**What I need:** [describe calculations]

Provide:
1. Formula for each calculation
2. Explanation of how each formula works
3. Named range recommendations
4. Error handling (IFERROR, data validation)
5. Performance optimization for large datasets
6. Conditional formatting rules
7. Pivot table setup if applicable
8. Chart recommendations
```

## 7. Cohort Analysis Builder
```
Design a cohort analysis for this business.

**Business type:** [SaaS / e-commerce / app]
**Key event:** [purchase / activation / engagement]
**Time granularity:** [weekly / monthly cohorts]
**Data available:** [describe what you track]

Provide:
1. Cohort definition (how to group users)
2. Metrics to track per cohort
3. SQL query to generate the cohort table
4. Visualization approach
5. How to interpret the results
6. Benchmarks for your business type
7. Actions to take based on patterns
```

## 8. Python Data Analysis Script
```
Write a Python script to analyze this data.

**Data source:** [CSV file / API / database]
**Analysis needed:** [describe]
**Output:** [report / visualization / dashboard / cleaned data]

Include:
1. Data loading and cleaning
2. Exploratory data analysis
3. Statistical tests (if appropriate)
4. Visualizations (matplotlib/seaborn/plotly)
5. Key findings summary (printed output)
6. Export results (CSV, charts as PNG)
7. Requirements.txt
8. Comments explaining each step
```

## 9. Forecasting Model
```
Build a forecast for this metric.

**Metric:** [what you're forecasting]
**Historical data:** [paste or describe — how many data points, time range]
**Forecast horizon:** [how far ahead]
**Known factors:** [seasonality, events, trends you're aware of]

Provide:
1. Data analysis (trend, seasonality, noise)
2. Model selection with rationale
3. Python code for the forecast
4. Confidence intervals
5. Accuracy metrics (MAPE, RMSE)
6. Visualization (historical + forecast)
7. Assumptions and limitations
8. When to re-run the forecast
```

## 10. Data Quality Audit
```
Audit this dataset for quality issues.

**Dataset:** [paste sample or describe]
**Expected schema:** [what the data should look like]
**Business rules:** [constraints that should hold]

Check for:
1. Missing values (which fields, what %)
2. Duplicates (exact and fuzzy)
3. Data type issues (strings in number fields, etc.)
4. Outliers (statistical + domain-based)
5. Inconsistencies (conflicting records)
6. Referential integrity (foreign keys that don't match)
7. Freshness (stale or delayed data)
8. Business rule violations
9. Data quality score (0-100)
10. Remediation plan (prioritized fixes with SQL/code)
```

## 11. Report Automation
```
Automate this recurring report.

**Current process:** [describe manual steps]
**Frequency:** [daily / weekly / monthly]
**Data sources:** [where data comes from]
**Recipients:** [who gets the report]
**Format:** [email / PDF / Slack / dashboard]

Build:
1. Data collection script
2. Analysis and calculations
3. Report template (formatted, professional)
4. Distribution mechanism
5. Scheduling setup
6. Error handling (what if data source is down?)
7. Logging and monitoring
8. Self-serve version (for ad-hoc requests)
```

## 12. Customer Segmentation
```
Create a customer segmentation model.

**Data available:** [what customer data you have]
**Business goal:** [personalization / targeting / retention / upsell]
**Current segments:** [any existing segmentation, or starting fresh]

Build:
1. Feature selection (which variables to use)
2. Segmentation methodology (RFM / K-means / rule-based)
3. Segment definitions (3-5 segments)
4. Segment profiles (demographics, behavior, value)
5. Naming convention (memorable, meaningful)
6. Code to assign customers to segments
7. Action playbook per segment (what to do differently)
8. Migration tracking (how customers move between segments)
```
