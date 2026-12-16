export const REPO_FULL_NAME = "cloud-itonami/app-itonami-crowdfunding" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-crowdfunding-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingpresales" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCrowdfunding" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Crowdfunding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for OEM D2C pre-sales, market validation, and crowdfunding campaign lifecycle management across campaign, pledge, settlement, tithe, and supporter entities." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "crowdfundingPreSalesToRepositoryAnchor",
    "fromObject": "Campaign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "crowdfundingPreSalesToCanonicalParent",
    "fromObject": "Campaign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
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
  "Supporter": "entityId",
  "TitheRecord": "entityId",
  "Claim": "entityId"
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
  "remit-tithe": {
    "objectType": "TitheRecord",
    "primaryKey": "entityId"
  },
  "fulfill-claim": {
    "objectType": "Claim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
