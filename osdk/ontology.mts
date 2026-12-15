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
  description: "Common governed interface for cloud-itonami/app-itonami-crowdfunding under ADR-2608130100 and ADR-0093.",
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

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A crowdfunding campaign for an OEM D2C product pre-sale or market validation initiative.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignTitle: str(),
    productDescription: str(),
    targetAmount: dbl(),
    currentAmount: dbl(),
    deadline: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPledge = defineObject({
  apiName: "Pledge",
  displayName: "Pledge",
  pluralDisplayName: "Pledges",
  description: "An individual financial commitment by a supporter toward a crowdfunding campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pledgeAmount: dbl(),
    pledgeTier: str(),
    pledgeStatus: str(),
    pledgedAt: ts(),
    paymentMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlement = defineObject({
  apiName: "Settlement",
  displayName: "Settlement",
  pluralDisplayName: "Settlements",
  description: "A financial settlement record that distributes pledged funds to the campaign organizer after campaign completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grossAmount: dbl(),
    netAmount: dbl(),
    titheAmount: dbl(),
    feeAmount: dbl(),
    settledAt: ts(),
    settlementStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaim = defineObject({
  apiName: "Claim",
  displayName: "Claim",
  pluralDisplayName: "Claims",
  description: "A claim record in the campaign claim pipeline for processing supporter reward fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimStatus: str(),
    rewardDescription: str(),
    shippingAddress: str(),
    claimedAt: ts(),
    fulfilledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupporter = defineObject({
  apiName: "Supporter",
  displayName: "Supporter",
  pluralDisplayName: "Supporters",
  description: "An individual or entity that has pledged support to a crowdfunding campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    atProtocolDid: str(),
    totalPledged: dbl(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheRecord = defineObject({
  apiName: "TitheRecord",
  displayName: "Tithe Record",
  pluralDisplayName: "Tithe Records",
  description: "A record tracking the tithe (10%) deduction from campaign settlements per the Itonami financial governance model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tithePercentage: dbl(),
    titheAmount: dbl(),
    titheStatus: str(),
    remittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasPledges = defineLink({
  apiName: "campaignHasPledges",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "pledges",
      displayName: "pledges",
      pluralDisplayName: "pledges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledge,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPledgeMadeBySupporter = defineLink({
  apiName: "pledgeMadeBySupporter",
  one: {
    object: objSupporter,
    metadata: {
      apiName: "pledges",
      displayName: "pledges",
      pluralDisplayName: "pledges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledge,
    metadata: {
      apiName: "supporter",
      displayName: "supporter",
      pluralDisplayName: "supporter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignSettledVia = defineLink({
  apiName: "campaignSettledVia",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlement,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPledgeClaimedAs = defineLink({
  apiName: "pledgeClaimedAs",
  one: {
    object: objPledge,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaim,
    metadata: {
      apiName: "pledge",
      displayName: "pledge",
      pluralDisplayName: "pledge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementAccruesTithe = defineLink({
  apiName: "settlementAccruesTithe",
  one: {
    object: objSettlement,
    metadata: {
      apiName: "titheRecords",
      displayName: "titheRecords",
      pluralDisplayName: "titheRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTitheRecord,
    metadata: {
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLaunchCampaign = defineCreateObjectAction({
  objectType: objCampaign,
  apiName: "launch-campaign",
  displayName: "Launch Campaign",
  description: "Transitions a draft campaign to active status, making it available for pledges on the public appview.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignTitle: reqStr(),
    productDescription: reqStr(),
    targetAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPledge = defineCreateObjectAction({
  objectType: objPledge,
  apiName: "record-pledge",
  displayName: "Record Pledge",
  description: "Creates a new pledge record linking a supporter to a campaign with a specified amount and reward tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pledgeAmount: reqDbl(),
    pledgeTier: reqStr(),
    pledgeStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSettlement = defineCreateObjectAction({
  objectType: objSettlement,
  apiName: "execute-settlement",
  displayName: "Execute Settlement",
  description: "Processes the financial settlement for a completed campaign, computing gross, tithe, fee, and net amounts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grossAmount: reqDbl(),
    netAmount: reqDbl(),
    titheAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillClaim = defineCreateObjectAction({
  objectType: objClaim,
  apiName: "fulfill-claim",
  displayName: "Fulfill Claim",
  description: "Marks a claim as fulfilled and records the fulfillment timestamp for reward delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimStatus: reqStr(),
    rewardDescription: reqStr(),
    shippingAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRemitTithe = defineCreateObjectAction({
  objectType: objTitheRecord,
  apiName: "remit-tithe",
  displayName: "Remit Tithe",
  description: "Remits the accrued tithe amount from a settlement to the designated Itonami governance account.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tithePercentage: reqDbl(),
    titheAmount: reqDbl(),
    titheStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
