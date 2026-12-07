---
title: "Docker Compose: Services, Networks, and Healthchecks"
excerpt: "Distinguish container startup from service readiness when organizing a local environment."
date: "2026-12-07"
category: "Developer Tooling · Docker"
updated: "2026-12-07"
---

Compose is useful when a team needs the same service layout rather than a database that happens to work on one laptop. A common failure is starting an application before its database is ready.

This complete local lab uses PostgreSQL plus a one-shot query container. It requires a working Docker Engine and Compose plugin. It needs neither an application Dockerfile nor an exposed host database port.

## 1. Create compose.yaml in a new lab directory

```yaml
name: portfolio-compose-lab
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: demo
      POSTGRES_PASSWORD: local-demo-only
      POSTGRES_DB: demo
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U demo -d demo"]
      interval: 2s
      timeout: 3s
      retries: 15
    volumes:
      - demo-db:/var/lib/postgresql/data
  probe:
    image: postgres:17-alpine
    environment:
      PGPASSWORD: local-demo-only
    depends_on:
      db:
        condition: service_healthy
    command: ["psql", "-h", "db", "-U", "demo", "-d", "demo", "-c", "SELECT 1 AS ready;"]
volumes:
  demo-db:
```

The db service owns the database; probe runs one query and exits. Both use the project's default network. The hostname db resolves to the database service, while localhost inside probe would refer to probe itself.

The credentials are local demonstration values. No ports are published, avoiding conflicts with another project's 5432. Add a free loopback host port only if a host tool actually needs one.

## 2. Check readiness deliberately

pg_isready drives the healthcheck. The service_healthy condition delays probe until that check succeeds. [Compose startup order](https://docs.docker.com/compose/how-tos/startup-order/) explains the distinction between started and healthy dependencies.

This check does not establish that migrations have run or that all application permissions are correct. The separate SELECT tests a connection with the demonstrated credentials.

## 3. Run and interpret the lab

```bash
docker compose config --quiet
docker compose up --abort-on-container-exit --exit-code-from probe
docker compose logs db probe
docker compose down
```

Expect a ready column containing 1 in probe's logs and exit code 0. The command deliberately stops the lab when probe exits and reports probe's result. It is not a production command for keeping an API online.

down removes the project's containers and network but retains demo-db. Only when intentionally discarding this lab's data should you use `docker compose down --volumes` in this project. Volume deletion is a data operation, not a universal troubleshooting step.

## 4. Diagnose the correct layer

A daemon error points to Engine availability or access. Authentication failure points to credentials and possibly a previously initialized volume. A missing hostname suggests a network mismatch. A healthy database with missing-table errors points to schema setup rather than startup delay.

Changing POSTGRES_PASSWORD does not reset an existing initialized database's password. Understand the stored data before editing configuration or removing volumes.

## 5. Adapt the model to an API

Replace probe with a real image/build and configure its database hostname as db. Keep bounded connection-error handling in the application: startup health does not guarantee permanent availability. Retrying writes requires more care than retrying reads because a failed connection may leave the write's outcome uncertain.

## References

- [Docker — Why use Compose?](https://docs.docker.com/compose/intro/features-uses/)
- [Docker — Control startup and shutdown order](https://docs.docker.com/compose/how-tos/startup-order/)
- [Docker — Networking in Compose](https://docs.docker.com/compose/how-tos/networking/)
