# Arktype Example with OpenAPI mappings

To generate the types.ts:

bunx --bun openapi-typescript schema.json --output types.ts --default-non-nullable true --properties-required-by-default true --export-type true --root-types true --root-types-no-schema-prefix true
