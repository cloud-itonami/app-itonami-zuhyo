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
  description: "Common governed interface for cloud-itonami/app-itonami-zuhyo under ADR-2608130100 and ADR-0093.",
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

export const objZuhyoDeck = defineObject({
  apiName: "ZuhyoDeck",
  displayName: "Zuhyo Deck",
  pluralDisplayName: "Zuhyo Decks",
  description: "A presentation deck authored in Kotoba for the Itonami Zuhyo dapp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deckTitle: str(),
    slideCount: int(),
    isPublished: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoSlideSurface = defineObject({
  apiName: "ZuhyoSlideSurface",
  displayName: "Zuhyo Slide Surface",
  pluralDisplayName: "Zuhyo Slide Surfaces",
  description: "A single rendered slide surface within a Zuhyo deck, backed by a Wasm module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceIndex: int(),
    wasmModulePath: str(),
    renderMode: str(),
    isInteractive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoWasmArtifact = defineObject({
  apiName: "ZuhyoWasmArtifact",
  displayName: "Zuhyo Wasm Artifact",
  pluralDisplayName: "Zuhyo Wasm Artifacts",
  description: "A compiled WebAssembly artifact produced by Amu selfhost for browser or Itonami OS execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    byteSize: int(),
    buildTimestamp: ts(),
    targetPlatform: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoPublicationRecord = defineObject({
  apiName: "ZuhyoPublicationRecord",
  displayName: "Zuhyo Publication Record",
  pluralDisplayName: "Zuhyo Publication Records",
  description: "Provenance record tracking the publication of a Wasm artifact or deck.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationId: str(),
    publishedAt: ts(),
    isPublic: bool(),
    didIdentifier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoAppviewComponent = defineObject({
  apiName: "ZuhyoAppviewComponent",
  displayName: "Zuhyo Appview Component",
  pluralDisplayName: "Zuhyo Appview Components",
  description: "A CLJS-based appview component serving as a placeholder or runtime surface for the Zuhyo dapp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    runtimePinVersion: str(),
    isPlaceholder: bool(),
    bundleSizeKb: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoHostBoundary = defineObject({
  apiName: "ZuhyoHostBoundary",
  displayName: "Zuhyo Host Boundary",
  pluralDisplayName: "Zuhyo Host Boundarys",
  description: "Definition of the app/host boundary governing state, migration, consent, and release gates per the shared office dapps design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    consentRequired: bool(),
    migrationVersion: int(),
    releaseGateStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeckContainsSlideSurface = defineLink({
  apiName: "deckContainsSlideSurface",
  one: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "slideSurfaces",
      displayName: "slideSurfaces",
      pluralDisplayName: "slideSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoSlideSurface,
    metadata: {
      apiName: "parentDeck",
      displayName: "parentDeck",
      pluralDisplayName: "parentDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSlideSurfaceBackedByWasmArtifact = defineLink({
  apiName: "slideSurfaceBackedByWasmArtifact",
  one: {
    object: objZuhyoSlideSurface,
    metadata: {
      apiName: "backingArtifacts",
      displayName: "backingArtifacts",
      pluralDisplayName: "backingArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoWasmArtifact,
    metadata: {
      apiName: "supportedSurface",
      displayName: "supportedSurface",
      pluralDisplayName: "supportedSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmArtifactHasPublicationRecord = defineLink({
  apiName: "wasmArtifactHasPublicationRecord",
  one: {
    object: objZuhyoWasmArtifact,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoPublicationRecord,
    metadata: {
      apiName: "publishedArtifact",
      displayName: "publishedArtifact",
      pluralDisplayName: "publishedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewComponentServesDeck = defineLink({
  apiName: "appviewComponentServesDeck",
  one: {
    object: objZuhyoAppviewComponent,
    metadata: {
      apiName: "servedDecks",
      displayName: "servedDecks",
      pluralDisplayName: "servedDecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "servingComponent",
      displayName: "servingComponent",
      pluralDisplayName: "servingComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostBoundaryGatesWasmArtifact = defineLink({
  apiName: "hostBoundaryGatesWasmArtifact",
  one: {
    object: objZuhyoHostBoundary,
    metadata: {
      apiName: "gatedArtifacts",
      displayName: "gatedArtifacts",
      pluralDisplayName: "gatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoWasmArtifact,
    metadata: {
      apiName: "gatingBoundary",
      displayName: "gatingBoundary",
      pluralDisplayName: "gatingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishZuhyoDeck = defineCreateObjectAction({
  objectType: objZuhyoDeck,
  apiName: "publish-zuhyo-deck",
  displayName: "Publish Zuhyo Deck",
  description: "Marks a Zuhyo deck as published and triggers publication record creation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deckTitle: reqStr(),
    slideCount: reqInt(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileSlideSurfaceWasm = defineCreateObjectAction({
  objectType: objZuhyoSlideSurface,
  apiName: "compile-slide-surface-wasm",
  displayName: "Compile Slide Surface Wasm",
  description: "Invokes Amu selfhost to compile a slide surface into a Wasm artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceIndex: reqInt(),
    wasmModulePath: reqStr(),
    renderMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWasmPublication = defineCreateObjectAction({
  objectType: objZuhyoWasmArtifact,
  apiName: "register-wasm-publication",
  displayName: "Register Wasm Publication",
  description: "Creates a publication record with provenance for a compiled Wasm artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    byteSize: reqInt(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyHostBoundary = defineCreateObjectAction({
  objectType: objZuhyoHostBoundary,
  apiName: "qualify-host-boundary",
  displayName: "Qualify Host Boundary",
  description: "Runs QEMU qualification checks against a host boundary definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryName: reqStr(),
    consentRequired: reqBool(),
    migrationVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAppviewRuntimePin = defineCreateObjectAction({
  objectType: objZuhyoAppviewComponent,
  apiName: "update-appview-runtime-pin",
  displayName: "Update Appview Runtime Pin",
  description: "Updates the actor-runtime pin version for an appview component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    runtimePinVersion: reqStr(),
    isPlaceholder: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
