import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoSlideSurface = defineObject({
  apiName: "ZuhyoSlideSurface",
  displayName: "Zuhyo Slide Surface",
  pluralDisplayName: "Zuhyo Slide Surfaces",
  description: "A single slide surface rendered via the CLJS appview or Wasm runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceIndex: int(),
    renderMode: str(),
    isInteractive: bool(),
    contentDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoWasmArtifact = defineObject({
  apiName: "ZuhyoWasmArtifact",
  displayName: "Zuhyo Wasm Artifact",
  pluralDisplayName: "Zuhyo Wasm Artifacts",
  description: "A compiled WebAssembly module produced by Amu selfhost for browser or OS execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildTimestamp: ts(),
    sizeBytes: int(),
    isQemuQualified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoReleaseGate = defineObject({
  apiName: "ZuhyoReleaseGate",
  displayName: "Zuhyo Release Gate",
  pluralDisplayName: "Zuhyo Release Gates",
  description: "A gate condition that must pass before a Zuhyo artifact can be released.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isPassed: bool(),
    checkedAt: ts(),
    failureCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZuhyoConsentRecord = defineObject({
  apiName: "ZuhyoConsentRecord",
  displayName: "Zuhyo Consent Record",
  pluralDisplayName: "Zuhyo Consent Records",
  description: "A consent record governing data access and execution permissions per the shared office dapps spec.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consentScope: str(),
    isGranted: bool(),
    grantedAt: ts(),
    expiresAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeckContainsSlideSurface = defineLink({
  apiName: "deckContainsSlideSurface",
  one: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "parentDeck",
      displayName: "parentDeck",
      pluralDisplayName: "parentDeck",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoSlideSurface,
    metadata: {
      apiName: "slideSurfaces",
      displayName: "slideSurfaces",
      pluralDisplayName: "slideSurfaces",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSlideSurfaceCompilesToWasm = defineLink({
  apiName: "slideSurfaceCompilesToWasm",
  one: {
    object: objZuhyoSlideSurface,
    metadata: {
      apiName: "sourceSlideSurface",
      displayName: "sourceSlideSurface",
      pluralDisplayName: "sourceSlideSurface",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoWasmArtifact,
    metadata: {
      apiName: "compiledArtifacts",
      displayName: "compiledArtifacts",
      pluralDisplayName: "compiledArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseGateBlocksArtifact = defineLink({
  apiName: "releaseGateBlocksArtifact",
  one: {
    object: objZuhyoReleaseGate,
    metadata: {
      apiName: "blockingGate",
      displayName: "blockingGate",
      pluralDisplayName: "blockingGate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoWasmArtifact,
    metadata: {
      apiName: "gatedArtifacts",
      displayName: "gatedArtifacts",
      pluralDisplayName: "gatedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentRecordAuthorizesDeck = defineLink({
  apiName: "consentRecordAuthorizesDeck",
  one: {
    object: objZuhyoConsentRecord,
    metadata: {
      apiName: "authorizingConsent",
      displayName: "authorizingConsent",
      pluralDisplayName: "authorizingConsent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "authorizedDecks",
      displayName: "authorizedDecks",
      pluralDisplayName: "authorizedDecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseGateRequiresConsent = defineLink({
  apiName: "releaseGateRequiresConsent",
  one: {
    object: objZuhyoReleaseGate,
    metadata: {
      apiName: "requiredConsent",
      displayName: "requiredConsent",
      pluralDisplayName: "requiredConsent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoConsentRecord,
    metadata: {
      apiName: "gatingConsents",
      displayName: "gatingConsents",
      pluralDisplayName: "gatingConsents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiZuhyoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiZuhyoGovernedRecords",
      displayName: "itonamiZuhyoGovernedRecords",
      pluralDisplayName: "itonamiZuhyoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiZuhyoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiZuhyoDomainItems",
      displayName: "itonamiZuhyoDomainItems",
      pluralDisplayName: "itonamiZuhyoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZuhyoDeck,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishZuhyoDeck = defineCreateObjectAction({
  objectType: objZuhyoDeck,
  apiName: "publish-zuhyo-deck",
  displayName: "Publish Zuhyo Deck",
  description: "Marks a deck as published after all release gates have passed.",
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
  displayName: "Compile Slide Surface to Wasm",
  description: "Triggers Amu selfhost compilation of a slide surface into a Wasm artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceIndex: reqInt(),
    renderMode: reqStr(),
    isInteractive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateReleaseGate = defineCreateObjectAction({
  objectType: objZuhyoReleaseGate,
  apiName: "evaluate-release-gate",
  displayName: "Evaluate Release Gate",
  description: "Re-evaluates a release gate condition and updates pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isPassed: reqBool(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantZuhyoConsent = defineCreateObjectAction({
  objectType: objZuhyoConsentRecord,
  apiName: "grant-zuhyo-consent",
  displayName: "Grant Zuhyo Consent",
  description: "Records a new consent grant for a specified scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentScope: reqStr(),
    isGranted: reqBool(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQemuQualifyWasmArtifact = defineCreateObjectAction({
  objectType: objZuhyoWasmArtifact,
  apiName: "qemu-qualify-wasm-artifact",
  displayName: "QEMU Qualify Wasm Artifact",
  description: "Runs QEMU host qualification against a compiled Wasm artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    buildTimestamp: reqTs(),
    sizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
