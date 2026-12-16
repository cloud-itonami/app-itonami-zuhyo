<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-zuhyo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-zuhyo-v1`
- **Display Name**: Itonami Zuhyo Presentation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiZuhyoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiZuhyoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ZuhyoDeck` (PK: `entityId`) — A presentation deck authored in Kotoba for the Itonami Zuhyo dapp.
- `ZuhyoSlideSurface` (PK: `entityId`) — A single slide surface rendered via the CLJS appview or Wasm runtime.
- `ZuhyoWasmArtifact` (PK: `entityId`) — A compiled WebAssembly module produced by Amu selfhost for browser or OS execution.
- `ZuhyoReleaseGate` (PK: `entityId`) — A gate condition that must pass before a Zuhyo artifact can be released.
- `ZuhyoConsentRecord` (PK: `entityId`) — A consent record governing data access and execution permissions per the shared office dapps spec.
