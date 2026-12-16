<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-crowdfunding — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-crowdfunding-v1`
- **Display Name**: Itonami Crowdfunding Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `crowdfundingPreSalesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `crowdfundingPreSalesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Campaign` (PK: `entityId`) — A crowdfunding campaign for OEM D2C product pre-sales and market validation.
- `Pledge` (PK: `entityId`) — An individual financial commitment by a supporter toward a campaign.
- `Settlement` (PK: `entityId`) — A financial settlement record for a campaign after its deadline or funding milestone.
- `Supporter` (PK: `entityId`) — An individual or entity that has pledged to a crowdfunding campaign.
- `TitheRecord` (PK: `entityId`) — A tithe (decima) remittance record associated with a supporter's pledge activity.
- `Claim` (PK: `entityId`) — A claim record for fulfillment of a pledged reward against a campaign.
