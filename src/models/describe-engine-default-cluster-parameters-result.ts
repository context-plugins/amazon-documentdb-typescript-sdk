import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineDefaultsSchema, type EngineDefaults } from "./engine-defaults.js";

export type DescribeEngineDefaultClusterParametersResult = {
  engineDefaults?: EngineDefaults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEngineDefaultClusterParametersResultSchema: Schema<DescribeEngineDefaultClusterParametersResult> =
  s.object<DescribeEngineDefaultClusterParametersResult>(
    {
      engineDefaults: s.optional(s.lazy(() => engineDefaultsSchema)),
      _keysMap: {
        engineDefaults: "EngineDefaults",
      },
    },
    { additionalProperties: s.json() },
  );
