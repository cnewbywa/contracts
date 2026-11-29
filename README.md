# contracts

Part of a technology test project.

OpenAPI, AsyncAPI and Avro contracts and the OpenFGA model, shared by both implementations.

See the [project overview](https://github.com/cnewbywa/.github) and the [plans](https://github.com/cnewbywa/platform-plans/blob/main/docs/plans/README.md).

## Layout

- `openapi/`: REST APIs, one file per service.
- `asyncapi/`: domain events.
- `avro/`: event schemas.

Generated clients and the OpenFGA model arrive with the first features that need them.

## Check

```bash
task test
```

## Licence

[Apache License 2.0](LICENSE)
