<div align="center">

# PsyScreen Candidates Microservice

Event-driven candidates microservice built with NestJS, Kafka, and PostgreSQL for psychological screening systems.

</div>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Kafka-231F20?style=for-the-badge&logo=apache-kafka&logoColor=white" alt="Kafka"/>
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
</p>

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **pnpm** (recommended) or npm/yarn
- **Docker** and **Docker Compose** for running dependencies
- **Node.js 22+**

### Installation & Running

All commands should be executed from the **root directory** of the project.

**1. Clone the Repository**

```bash
git clone https://github.com/guilherhenri/psyscreen.git
cd psyscreen/services/candidates
```

**2. Set Up Environment Variables**

Copy the example file or create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Or create manually with the following variables:

```env
NODE_ENV=development
DATABASE_HOST=localhost
DATABASE_USER=candidates
DATABASE_PASSWORD=candidates123
DATABASE_NAME=candidates
DATABASE_PORT=5453
KAFKAJS_NO_PARTITIONER_WARNING=1
KAFKA_BROKER=localhost:9092
```

**3. Start Dependencies (PostgreSQL + Kafka)**

```bash
docker compose up -d
```

**4. Install Dependencies & Run Migrations**

```bash
pnpm install
pnpm migration:run:dev
```

**5. Start the Microservice**

```bash
pnpm start:dev
```

🎉 **All done!** The microservice is now listening to Kafka topics and ready to process extracted resumes.

---

## Kafka Topics

The service listens to the following Kafka topics:

| Topic                          | Handler                            | Description                   |
| ------------------------------ | ---------------------------------- | ----------------------------- |
| `resumes.event.text_extracted` | `document-extracted-event.handler` | Resume text extracted payload |

The service also publishes:

| Topic                              | Description                                                        |
| ---------------------------------- | ------------------------------------------------------------------ |
| `candidates.event.profile_created` | Candidate profile created payload (contract, optional `vacancyId`) |

**Consumer Group:** `candidates-consumer`

---

## Tests

There are two types of tests:

- **Unit tests** → Domain logic and use cases
- **Integration tests** → Kafka handlers with real database

### Available test scripts

```bash
# Run all unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run integration tests
pnpm test:integration

# Generate coverage report
pnpm test:cov
```

---

## Technical Decisions

### Architecture

**Clean Architecture + DDD**  
The project follows Clean Architecture principles with Domain-Driven Design patterns:

- **Domain Layer**: Entities (business logic)
- **Application Layer**: Use cases and repository interfaces
- **Infrastructure Layer**: Framework-specific implementations (NestJS, TypeORM, Kafka)

This separation ensures:

- Business logic is framework-agnostic
- Easy testing with in-memory repositories
- Flexibility to swap implementations

**Event-Driven with Kafka**  
Chose Kafka over HTTP REST for decoupled communication between microservices. This provides:

- Asynchronous processing
- Scalability and fault tolerance
- Event sourcing capabilities for audit logs

### Database

**TypeORM + PostgreSQL**  
TypeORM provides:

- Type-safe database operations
- Automatic migrations
- Repository pattern implementation

**Migration Strategy**  
All schema changes are versioned and tracked via TypeORM migrations, ensuring consistent deployments across environments.

### Candidate Processing

**Identity + Profile Extraction**  
The service builds candidate identity and structured profiles from extracted resume text:

- Dedupe by existing identity (email/phone/LinkedIn)
- Build CandidateProfile with skills, education, experiences, and raw text
- Publish CandidateProfile.Created domain event to Kafka

### Why TypeScript?

TypeScript provides:

- Type safety for domain entities and DTOs
- Better IDE support and refactoring
- Prevents runtime errors in Kafka message handling
- Industry standard for production NestJS applications

---

## Project Structure

```
src/
├── core/              # Shared kernel (entities, events, Either monad)
├── domain/
│   ├── application/   # Use cases and interfaces
│   └── enterprise/    # Domain entities and events
└── infra/             # Framework implementations
    ├── database/      # TypeORM entities and repositories
    ├── handlers/      # Kafka message handlers
    └── messaging/     # Kafka event publisher
```

---

## Available Scripts

### Development

```json
{
  "start:dev": "Start development server with hot-reload",
  "start:debug": "Start with Node.js debugger attached",
  "migration:generate": "Generate migration from entity changes",
  "migration:run:dev": "Apply pending migrations (development)",
  "migration:revert:dev": "Rollback last migration (development)",
  "migration:show:dev": "Show all migrations and their status"
}
```

### Production

```json
{
  "build": "Build application for production",
  "start:prod": "Start production server",
  "migration:run:prod": "Apply pending migrations (production)",
  "migration:revert:prod": "Rollback last migration (production)",
  "migration:show:prod": "Show all migrations and their status"
}
```

### Testing & Quality

```json
{
  "test": "Run unit tests",
  "test:watch": "Run tests in watch mode",
  "test:integration": "Run integration tests",
  "test:cov": "Generate test coverage report",
  "check": "Type-check without emitting files",
  "lint": "Fix linting issues automatically",
  "format": "Format code with Prettier"
}
```

---

## Environment Variables

| Variable                         | Required | Default        | Description               |
| -------------------------------- | -------- | -------------- | ------------------------- |
| `NODE_ENV`                       | Yes      | -              | Application environment   |
| `DATABASE_HOST`                  | Yes      | -              | PostgreSQL host           |
| `DATABASE_USER`                  | Yes      | -              | Database user             |
| `DATABASE_PASSWORD`              | Yes      | -              | Database password         |
| `DATABASE_NAME`                  | Yes      | -              | Database name             |
| `DATABASE_PORT`                  | Yes      | -              | Database port             |
| `KAFKA_BROKER`                   | No       | localhost:9092 | Kafka broker address      |
| `KAFKAJS_NO_PARTITIONER_WARNING` | No       | 1              | Suppress KafkaJS warnings |

---

## License

This project is licensed under the ISC License - see the `LICENSE` file for details.
