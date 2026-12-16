export const REPO_FULL_NAME = "cloud-itonami/app-itonami-monosashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-monosashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.monosashiskillyardstick" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMonosashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Monosashi Predictive-Actor Skill Yardstick" as const;
export const ONTOLOGY_SUMMARY = "A proper-scoring meta-evaluator ontology that measures how well predictive actors forecast against baselines, producing distribution-only skill bands while remaining structurally forbidden from becomi" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "monosashiSkillYardstickToRepositoryAnchor",
    "fromObject": "ForecastActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "monosashiSkillYardstickToCanonicalParent",
    "fromObject": "ForecastActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/monosashi-skill-yardstick-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForecastActor": "actorId",
  "BaselineForecast": "baselineId",
  "ScoreResidual": "residualId",
  "SkillBand": "bandId",
  "BandCoherenceCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "register-forecast-actor": {
    "objectType": "ForecastActor",
    "primaryKey": "actorId"
  },
  "ingest-score-residual": {
    "objectType": "ScoreResidual",
    "primaryKey": "residualId"
  },
  "compute-skill-band": {
    "objectType": "SkillBand",
    "primaryKey": "bandId"
  },
  "validate-band-coherence": {
    "objectType": "BandCoherenceCheck",
    "primaryKey": "checkId"
  },
  "establish-baseline": {
    "objectType": "BaselineForecast",
    "primaryKey": "baselineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
