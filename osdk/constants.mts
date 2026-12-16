export const REPO_FULL_NAME = "cloud-itonami/app-itonami-zuhyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-zuhyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamizuhyo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiZuhyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Zuhyo Presentation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami Zuhyo presentation dapp covering slide decks, slide surfaces, Wasm artifacts, and release gates." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiZuhyoToRepositoryAnchor",
    "fromObject": "ZuhyoDeck",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiZuhyoToCanonicalParent",
    "fromObject": "ZuhyoDeck",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-zuhyo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ZuhyoDeck": "entityId",
  "ZuhyoSlideSurface": "entityId",
  "ZuhyoWasmArtifact": "entityId",
  "ZuhyoReleaseGate": "entityId",
  "ZuhyoConsentRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-zuhyo-deck": {
    "objectType": "ZuhyoDeck",
    "primaryKey": "entityId"
  },
  "compile-slide-surface-wasm": {
    "objectType": "ZuhyoSlideSurface",
    "primaryKey": "entityId"
  },
  "evaluate-release-gate": {
    "objectType": "ZuhyoReleaseGate",
    "primaryKey": "entityId"
  },
  "grant-zuhyo-consent": {
    "objectType": "ZuhyoConsentRecord",
    "primaryKey": "entityId"
  },
  "qemu-qualify-wasm-artifact": {
    "objectType": "ZuhyoWasmArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
