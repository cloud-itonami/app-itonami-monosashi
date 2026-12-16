import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objForecastActor = defineObject({
  apiName: "ForecastActor",
  displayName: "Forecast Actor",
  pluralDisplayName: "Forecast Actors",
  description: "A registered predictive actor whose forecasts are scored by monosashi; actors are evaluated per-baseline and never pooled across baselines.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorLabel: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    sourceEngine: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBaselineForecast = defineObject({
  apiName: "BaselineForecast",
  displayName: "Baseline Forecast",
  pluralDisplayName: "Baseline Forecasts",
  description: "A climatology or reference baseline against which actor forecasts are scored; skill is never pooled across different baselines.",
  primaryKeyPropertyApiName: "baselineId",
  titlePropertyApiName: "baselineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    baselineId: str(),
    baselineLabel: str(),
    baselineType: str(),
    creationTimestamp: ts(),
    establishedFlag: bool(),
    residualId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScoreResidual = defineObject({
  apiName: "ScoreResidual",
  displayName: "Score Residual",
  pluralDisplayName: "Score Residuals",
  description: "An empirical, outcome-verified skill measurement for a specific (actor, baseline) pair, capturing CRPS, pinball, logscore, skill-vs-baseline, and PIT metrics.",
  primaryKeyPropertyApiName: "residualId",
  titlePropertyApiName: "residualId",
  implementsInterfaces: interfaceMapping,
  properties: {
    residualId: str(),
    crpsValue: dbl(),
    pinballValue: dbl(),
    logscoreValue: dbl(),
    skillVsBaseline: dbl(),
    pitValue: dbl(),
    ingestionTimestamp: ts(),
    actorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillBand = defineObject({
  apiName: "SkillBand",
  displayName: "Skill Band",
  pluralDisplayName: "Skill Bands",
  description: "A distribution-only skill band computed per (actor, baseline) pair, containing p10/p50/p90 quantiles; structurally forbidden from becoming a reward target.",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    p10Quantile: dbl(),
    p50Quantile: dbl(),
    p90Quantile: dbl(),
    sampleCount: int(),
    computationTimestamp: ts(),
    rewardForbiddenFlag: bool(),
    residualId: str(),
    actorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBandCoherenceCheck = defineObject({
  apiName: "BandCoherenceCheck",
  displayName: "Band Coherence Check",
  pluralDisplayName: "Band Coherence Checks",
  description: "A diagnostic cross-check comparing skill band widths against system-dynamics ensemble band widths from tsuchifumi to detect incoherence.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    ensembleP10: dbl(),
    ensembleP50: dbl(),
    ensembleP90: dbl(),
    coherenceRatio: dbl(),
    coherentFlag: bool(),
    checkTimestamp: ts(),
    bandId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorProducesResidual = defineLink({
  apiName: "actorProducesResidual",
  one: {
    object: objForecastActor,
    metadata: {
      apiName: "producedResiduals",
      displayName: "producedResiduals",
      pluralDisplayName: "producedResiduals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScoreResidual,
    metadata: {
      apiName: "producingActor",
      displayName: "producingActor",
      pluralDisplayName: "producingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkResidualBasisBaseline = defineLink({
  apiName: "residualBasisBaseline",
  one: {
    object: objScoreResidual,
    metadata: {
      apiName: "basisBaselines",
      displayName: "basisBaselines",
      pluralDisplayName: "basisBaselines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaselineForecast,
    metadata: {
      apiName: "basisResidual",
      displayName: "basisResidual",
      pluralDisplayName: "basisResidual",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "residualId",
});

export const linkResidualAggregatesBand = defineLink({
  apiName: "residualAggregatesBand",
  one: {
    object: objScoreResidual,
    metadata: {
      apiName: "aggregatedBands",
      displayName: "aggregatedBands",
      pluralDisplayName: "aggregatedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillBand,
    metadata: {
      apiName: "aggregatingResidual",
      displayName: "aggregatingResidual",
      pluralDisplayName: "aggregatingResidual",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "residualId",
});

export const linkBandSubjectToCoherence = defineLink({
  apiName: "bandSubjectToCoherence",
  one: {
    object: objSkillBand,
    metadata: {
      apiName: "subjectedChecks",
      displayName: "subjectedChecks",
      pluralDisplayName: "subjectedChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBandCoherenceCheck,
    metadata: {
      apiName: "subjectingBand",
      displayName: "subjectingBand",
      pluralDisplayName: "subjectingBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bandId",
});

export const linkActorSubjectToBand = defineLink({
  apiName: "actorSubjectToBand",
  one: {
    object: objForecastActor,
    metadata: {
      apiName: "subjectedBands",
      displayName: "subjectedBands",
      pluralDisplayName: "subjectedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillBand,
    metadata: {
      apiName: "subjectingActor",
      displayName: "subjectingActor",
      pluralDisplayName: "subjectingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "monosashiSkillYardstickToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "monosashiSkillYardstickGovernedRecords",
      displayName: "monosashiSkillYardstickGovernedRecords",
      pluralDisplayName: "monosashiSkillYardstickGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "monosashiSkillYardstickToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "monosashiSkillYardstickDomainItems",
      displayName: "monosashiSkillYardstickDomainItems",
      pluralDisplayName: "monosashiSkillYardstickDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterForecastActor = defineCreateObjectAction({
  objectType: objForecastActor,
  apiName: "register-forecast-actor",
  displayName: "Register Forecast Actor",
  description: "Registers a new predictive actor (from mitooshi, tsuchifumi, or hakoniwa) into the monosashi yardstick for evaluation.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorLabel: reqStr(),
    registrationTimestamp: reqTs(),
    activeFlag: reqBool(),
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
  displayName: "Ingest Score Residual",
  description: "Ingests a new empirical score residual (CRPS, pinball, logscore, skill-vs-baseline, PIT) from mitooshi for a given (actor, baseline) pair.",
  status: "active",
  parameterConfiguration: {
    residualId: reqStr(),
    crpsValue: reqDbl(),
    pinballValue: reqDbl(),
    logscoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeSkillBand = defineCreateObjectAction({
  objectType: objSkillBand,
  apiName: "compute-skill-band",
  displayName: "Compute Skill Band",
  description: "Computes a distribution-only skill band (p10/p50/p90) from aggregated residuals for a specific (actor, baseline) pair.",
  status: "active",
  parameterConfiguration: {
    bandId: reqStr(),
    p10Quantile: reqDbl(),
    p50Quantile: reqDbl(),
    p90Quantile: reqDbl(),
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
  displayName: "Validate Band Coherence",
  description: "Cross-checks a computed skill band against the tsuchifumi system-dynamics ensemble to detect width incoherence.",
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

export const actionEstablishBaseline = defineCreateObjectAction({
  objectType: objBaselineForecast,
  apiName: "establish-baseline",
  displayName: "Establish Baseline",
  description: "Establishes and locks a new baseline forecast (climatology, persistence, or naive) for use in skill evaluation.",
  status: "active",
  parameterConfiguration: {
    baselineId: reqStr(),
    baselineLabel: reqStr(),
    baselineType: reqStr(),
    creationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
