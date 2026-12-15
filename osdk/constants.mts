export const REPO_FULL_NAME = "cloud-itonami/app-itonami-monosashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-monosashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.monosashiskillyardstick" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMonosashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Monosashi Skill Yardstick" as const;
export const ONTOLOGY_SUMMARY = "A predictive-actor skill evaluation ontology that measures forecast quality via proper scoring rules, enforces distribution-only output, and structurally prevents the yardstick from becoming a reward" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SkillBand": "bandId",
  "ScoreResidual": "residualId",
  "BaselineForecast": "baselineId",
  "BandCoherenceCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "compute-skill-band": {
    "objectType": "SkillBand",
    "primaryKey": "bandId"
  },
  "validate-band-coherence": {
    "objectType": "BandCoherenceCheck",
    "primaryKey": "checkId"
  },
  "register-forecast-actor": {
    "objectType": "ForecastActor",
    "primaryKey": "actorId"
  },
  "ingest-score-residual": {
    "objectType": "ScoreResidual",
    "primaryKey": "residualId"
  },
  "establish-baseline": {
    "objectType": "BaselineForecast",
    "primaryKey": "baselineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
