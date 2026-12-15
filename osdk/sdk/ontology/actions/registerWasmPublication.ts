import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWasmPublication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPlatform: {
      displayName: 'TargetPlatform';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a publication record with provenance for a compiled Wasm artifact.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly targetPlatform?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a publication record with provenance for a compiled Wasm artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWasmPublication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWasmPublication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a publication record with provenance for a compiled Wasm artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [targetPlatform]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWasmPublication extends ActionDefinition<registerWasmPublication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWasmPublication';
    description: 'Creates a publication record with provenance for a compiled Wasm artifact.';
    displayName: 'Register Wasm Publication';
    modifiedEntities: {
      ZuhyoWasmArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWasmPublication.ParamsDefinition;
    rid: 'ri.action.register-wasm-publication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-wasm-publication';

    signatures: registerWasmPublication.Signatures;
  };
  apiName: 'registerWasmPublication';
  type: 'action';
  unsanitizedApiName: 'register-wasm-publication';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWasmPublication: registerWasmPublication = {
  apiName: 'registerWasmPublication',
  type: 'action',
  unsanitizedApiName: 'register-wasm-publication',
  osdkMetadata: $osdkMetadata,
};
