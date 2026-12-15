export const REPO_FULL_NAME = "cloud-itonami/app-itonami-crowdfunding" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-crowdfunding-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingpresales" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCrowdfunding" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Crowdfunding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for OEM D2C pre-sales, market validation, and crowdfunding campaign lifecycle management across the Itonami cloud platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-pre-sales-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Campaign": "entityId",
  "Pledge": "entityId",
  "Settlement": "entityId",
  "Claim": "entityId",
  "Supporter": "entityId",
  "TitheRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "launch-campaign": {
    "objectType": "Campaign",
    "primaryKey": "entityId"
  },
  "record-pledge": {
    "objectType": "Pledge",
    "primaryKey": "entityId"
  },
  "execute-settlement": {
    "objectType": "Settlement",
    "primaryKey": "entityId"
  },
  "fulfill-claim": {
    "objectType": "Claim",
    "primaryKey": "entityId"
  },
  "remit-tithe": {
    "objectType": "TitheRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
