export const REPO_FULL_NAME = "cloud-itonami/app-itonami-zuhyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-zuhyo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamizuhyo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiZuhyo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Zuhyo Presentation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Zuhyo presentation dapp covering slide decks, slide surfaces, Wasm artifacts, and publication provenance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ZuhyoPublicationRecord": "entityId",
  "ZuhyoAppviewComponent": "entityId",
  "ZuhyoHostBoundary": "entityId"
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
  "register-wasm-publication": {
    "objectType": "ZuhyoWasmArtifact",
    "primaryKey": "entityId"
  },
  "qualify-host-boundary": {
    "objectType": "ZuhyoHostBoundary",
    "primaryKey": "entityId"
  },
  "update-appview-runtime-pin": {
    "objectType": "ZuhyoAppviewComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
