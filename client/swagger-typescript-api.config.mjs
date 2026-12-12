// TypeSpec seals models with `additionalProperties: { not: {} }` (OpenAPI 3.0
// has no way to emit `false` from TypeSpec). swagger-typescript-api renders
// that as `[key: string]: any`, which makes the generated types accept any
// property. Drop it so models become plain interfaces, which TypeScript
// already treats as closed.
const isSealed = (schema) =>
  schema?.additionalProperties?.not !== undefined &&
  Object.keys(schema.additionalProperties.not).length === 0;

export default {
  hooks: {
    onPreParseSchema: (schema) => {
      if (isSealed(schema)) {
        delete schema.additionalProperties;
      }
    },
  },
};
