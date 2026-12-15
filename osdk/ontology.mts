import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-monosashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objForecastActor = defineObject({
  apiName: "ForecastActor",
  displayName: "予測主体 (Forecast Actor)",
  pluralDisplayName: "予測主体 (Forecast Actor)s",
  description: "A predictive actor whose forecasts are evaluated by monosashi. Each actor is bound to a specific domain and produces distributional forecasts.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    domainScope: str(),
    activationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillBand = defineObject({
  apiName: "SkillBand",
  displayName: "スキル帯域 (Skill Band)",
  pluralDisplayName: "スキル帯域 (Skill Band)s",
  description: "A distribution-only skill measurement for a specific (actor, baseline) pair. Skill is never pooled across baselines; output is always a distribution band (p10/p50/p90).",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    p10Score: dbl(),
    p50Score: dbl(),
    p90Score: dbl(),
    calibrationDeviation: dbl(),
    sampleCount: int(),
    computationTimestamp: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScoreResidual = defineObject({
  apiName: "ScoreResidual",
  displayName: "スコア残差 (Score Residual)",
  pluralDisplayName: "スコア残差 (Score Residual)s",
  description: "An individual proper-scoring residual from mitooshi (見通し), representing one forecast evaluation event against a baseline.",
  primaryKeyPropertyApiName: "residualId",
  titlePropertyApiName: "residualId",
  implementsInterfaces: interfaceMapping,
  properties: {
    residualId: str(),
    crpsValue: dbl(),
    pinballValue: dbl(),
    logScoreValue: dbl(),
    pitValue: dbl(),
    skillVsBaseline: dbl(),
    evaluationTimestamp: ts(),
    bandId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBaselineForecast = defineObject({
  apiName: "BaselineForecast",
  displayName: "ベースライン予測 (Baseline Forecast)",
  pluralDisplayName: "ベースライン予測 (Baseline Forecast)s",
  description: "A reference forecast (e.g., climatology) against which actor forecasts are scored. Skill is never pooled across different baselines.",
  primaryKeyPropertyApiName: "baselineId",
  titlePropertyApiName: "baselineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    baselineId: str(),
    baselineName: str(),
    baselineType: str(),
    creationTimestamp: ts(),
    bandId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBandCoherenceCheck = defineObject({
  apiName: "BandCoherenceCheck",
  displayName: "帯域整合性検査 (Band Coherence Check)",
  pluralDisplayName: "帯域整合性検査 (Band Coherence Check)s",
  description: "A diagnostic cross-check from tsuchifumi (土踏み) that validates whether the skill band is coherent with the system-dynamics ensemble (p10/p50/p90 band-width).",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    ensembleP10: dbl(),
    ensembleP50: dbl(),
    ensembleP90: dbl(),
    coherenceRatio: dbl(),
    isCoherent: bool(),
    checkTimestamp: ts(),
    bandId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesSkillBand = defineLink({
  apiName: "producesSkillBand",
  one: {
    object: objForecastActor,
    metadata: {
      apiName: "producedBands",
      displayName: "producedBands",
      pluralDisplayName: "producedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillBand,
    metadata: {
      apiName: "producingActor",
      displayName: "producingActor",
      pluralDisplayName: "producingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkEvaluatedAgainstBaseline = defineLink({
  apiName: "evaluatedAgainstBaseline",
  one: {
    object: objSkillBand,
    metadata: {
      apiName: "evaluatedBands",
      displayName: "evaluatedBands",
      pluralDisplayName: "evaluatedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaselineForecast,
    metadata: {
      apiName: "evaluatingBaseline",
      displayName: "evaluatingBaseline",
      pluralDisplayName: "evaluatingBaseline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkContainsResiduals = defineLink({
  apiName: "containsResiduals",
  one: {
    object: objSkillBand,
    metadata: {
      apiName: "containedResiduals",
      displayName: "containedResiduals",
      pluralDisplayName: "containedResiduals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScoreResidual,
    metadata: {
      apiName: "containingBand",
      displayName: "containingBand",
      pluralDisplayName: "containingBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkCrossCheckedByCoherence = defineLink({
  apiName: "crossCheckedByCoherence",
  one: {
    object: objSkillBand,
    metadata: {
      apiName: "coherenceChecks",
      displayName: "coherenceChecks",
      pluralDisplayName: "coherenceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBandCoherenceCheck,
    metadata: {
      apiName: "checkedBand",
      displayName: "checkedBand",
      pluralDisplayName: "checkedBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkForecastsAgainstBaseline = defineLink({
  apiName: "forecastsAgainstBaseline",
  one: {
    object: objForecastActor,
    metadata: {
      apiName: "forecastsAgainst",
      displayName: "forecastsAgainst",
      pluralDisplayName: "forecastsAgainst",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaselineForecast,
    metadata: {
      apiName: "forecastedBaselines",
      displayName: "forecastedBaselines",
      pluralDisplayName: "forecastedBaselines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const actionComputeSkillBand = defineCreateObjectAction({
  objectType: objSkillBand,
  apiName: "compute-skill-band",
  displayName: "スキル帯域算出 (Compute Skill Band)",
  description: "Computes a distribution-only skill band (p10/p50/p90) for a given (actor, baseline) pair from score residuals. Enforces that skill is never pooled across baselines.",
  status: "active",
  parameterConfiguration: {
    bandId: reqStr(),
    p10Score: reqDbl(),
    p50Score: reqDbl(),
    p90Score: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateBandCoherence = defineCreateObjectAction({
  objectType: objBandCoherenceCheck,
  apiName: "validate-band-coherence",
  displayName: "帯域整合性検証 (Validate Band Coherence)",
  description: "Runs a tsuchifumi cross-check to validate whether the computed skill band is coherent with the system-dynamics ensemble band-width.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    ensembleP10: reqDbl(),
    ensembleP50: reqDbl(),
    ensembleP90: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterForecastActor = defineCreateObjectAction({
  objectType: objForecastActor,
  apiName: "register-forecast-actor",
  displayName: "予測主体登録 (Register Forecast Actor)",
  description: "Registers a new predictive actor into the monosashi yardstick for ongoing skill evaluation.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    domainScope: reqStr(),
    activationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestScoreResidual = defineCreateObjectAction({
  objectType: objScoreResidual,
  apiName: "ingest-score-residual",
  displayName: "スコア残差取込 (Ingest Score Residual)",
  description: "Ingests a new proper-scoring residual (CRPS, pinball, logscore, PIT, skill-vs-baseline) from mitooshi into the evaluation pipeline.",
  status: "active",
  parameterConfiguration: {
    residualId: reqStr(),
    crpsValue: reqDbl(),
    pinballValue: reqDbl(),
    logScoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishBaseline = defineCreateObjectAction({
  objectType: objBaselineForecast,
  apiName: "establish-baseline",
  displayName: "ベースライン確立 (Establish Baseline)",
  description: "Establishes a new reference baseline (climatology, persistence, naive) against which actor forecasts will be scored.",
  status: "active",
  parameterConfiguration: {
    baselineId: reqStr(),
    baselineName: reqStr(),
    baselineType: reqStr(),
    creationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
