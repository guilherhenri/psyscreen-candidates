# PsyScreen Candidates Microservice

Event-driven candidates microservice built with NestJS, Kafka, and PostgreSQL for identity and profile extraction.

## Features

- Consume extracted resume text events
- Candidate identity deduplication (email/phone/LinkedIn)
- Structured candidate profile creation
- Kafka-based messaging for decoupled processing
- PostgreSQL persistence

## Quick Start

```bash
docker pull guilherhenri/psyscreen-candidates:latest

docker run -d \
  -e DATABASE_HOST=your-db-host \
  -e DATABASE_USER=candidates \
  -e DATABASE_PASSWORD=candidates123 \
  -e DATABASE_NAME=candidates \
  -e DATABASE_PORT=5432 \
  -e KAFKA_BROKER=kafka:9092 \
  guilherhenri/psyscreen-candidates:latest
```

## Environment Variables

| Variable                         | Required | Default             | Description                                           |
| -------------------------------- | -------- | ------------------- | ----------------------------------------------------- |
| `NODE_ENV`                       | Yes      | -                   | Application environment (development/production/test) |
| `DATABASE_HOST`                  | Yes      | -                   | PostgreSQL host                                       |
| `DATABASE_USER`                  | Yes      | -                   | Database user                                         |
| `DATABASE_PASSWORD`              | Yes      | -                   | Database password                                     |
| `DATABASE_NAME`                  | Yes      | -                   | Database name                                         |
| `DATABASE_PORT`                  | Yes      | -                   | Database port                                         |
| `DATABASE_SCHEMA`                | No       | public              | PostgreSQL schema                                     |
| `KAFKA_BROKER`                   | No       | localhost:9092      | Kafka broker address                                  |
| `KAFKA_CLIENT_ID`                | No       | candidates          | Kafka client id                                       |
| `KAFKA_CONSUMER_GROUP`           | No       | candidates-consumer | Kafka consumer group                                  |
| `KAFKA_RETRY_COUNT`              | No       | 8                   | Kafka retry count                                     |
| `KAFKAJS_NO_PARTITIONER_WARNING` | No       | 1                   | Suppress KafkaJS warnings                             |

## Kafka Topics

The service listens to the following Kafka topics:

- `resumes.event.text_extracted` - Resume text extracted payload

The service publishes:

- `candidates.event.profile_created` - Candidate profile created payload

**Consumer Group:** `candidates-consumer`

## License

ISC
