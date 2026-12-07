---
title: "Observability: Connecting Logs, Metrics, and Traces"
excerpt: "Choose signals for slow-API investigations, correlate requests across services, and minimize sensitive telemetry."
date: "2026-12-07"
category: "Cloud · Observability"
updated: "2026-12-07"
---

A task list can feel slow while returning 200 responses. Counting only server errors misses that experience. Investigation needs impact, a representative request, and evidence about where its time went.

This is a simulated incident. The durations below are teaching data, not measured production performance.

## 1. Choose the signal for the question

Metrics show affected traffic and timing trends. Logs describe events in an individual request. Traces show its component operations. The [OpenTelemetry primer](https://opentelemetry.io/docs/concepts/observability-primer/) explains how these perspectives complement each other.

OpenTelemetry instrumentation still needs an appropriate storage/query backend; installing an SDK alone does not produce a useful dashboard.

## 2. Correlate structured events

```json
{"service":"task-api","event":"request.completed","route":"GET /tasks","status":200,"duration_ms":1260,"trace_id":"demo-trace-a"}
{"service":"task-api","event":"db.slow_query","operation":"list_tasks","duration_ms":1100,"trace_id":"demo-trace-a"}
```

The shared trace ID connects these events. A 1100 ms database operation within a 1260 ms request suggests investigating database work first. It does not yet prove a missing index: inspect the query, plan, and connection waiting time.

Stable JSON fields make filtering by event, route, and correlation easier than searching arbitrary prose.

## 3. Inspect span relationships

```text
GET /tasks              1260 ms  [root span]
  authenticate            20 ms
  database.list_tasks   1100 ms
  serialize               30 ms
  other work             110 ms
```

This deliberately simplified timeline is sequential. Real child spans may overlap or nest, so adding all durations can double-count time. Use parent-child relationships and the trace viewer's timeline.

Propagate trace context across service boundaries. An application request ID in service A does not automatically create distributed tracing in service B. Choose runtime-specific instrumentation and follow its initialization-order requirements.

## 4. Define the denominator

```js
function summarizeRequests(requests) {
  if (requests.length === 0) return { total: 0, errors: 0, errorRate: null };
  const errors = requests.filter(item => item.status >= 500).length;
  return { total: requests.length, errors, errorRate: errors / requests.length };
}
// summarizeRequests([{status: 200}, {status: 500}, {status: 200}])
// -> {total: 3, errors: 1, errorRate: 1 / 3}
```

The empty case returns null instead of suggesting a meaningful rate without observations. Production metrics also need time windows, aggregation, and SLO-specific definitions; downloading every log into JavaScript is not the intended implementation.

Track distributions such as p95 alongside averages. Avoid unbounded metric labels such as individual user IDs, task IDs, or raw URLs containing IDs. Trace IDs belong in correlation workflows rather than an unlimited dimension on every counter.

## 5. Minimize sensitive telemetry

Allowlist fields such as route template, status, operation, and duration. Do not dump authorization headers, cookies, or private task contents. Follow [sensitive-data guidance](https://opentelemetry.io/docs/security/handling-sensitive-data/) and test redaction using synthetic data.

Collector-side filtering is not permission to collect everything initially. Define retention and access controls along with field selection.

## 6. Rehearse an investigation

Inject a controlled delay in a lab, confirm the metric reflects it, inspect a representative trace, and locate correlated logs. Remove the delay and verify the signal changes. This article establishes the investigation model; it does not claim to install a working exporter/collector stack.

## References

- [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/)
- [OpenTelemetry — Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)
