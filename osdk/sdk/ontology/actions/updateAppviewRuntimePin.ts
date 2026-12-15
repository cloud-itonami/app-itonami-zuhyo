import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateAppviewRuntimePin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleSizeKb: {
      displayName: 'BundleSizeKb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPlaceholder: {
      displayName: 'IsPlaceholder';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    runtimePinVersion: {
      displayName: 'RuntimePinVersion';
      multiplicity: false;
      nullable: false;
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
   * Updates the actor-runtime pin version for an appview component.
   */
  export interface Params {
    readonly bundleSizeKb?: ActionParam.PrimitiveType<'double'> | null;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPlaceholder: ActionParam.PrimitiveType<'boolean'>;

    readonly runtimePinVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the actor-runtime pin version for an appview component.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAppviewRuntimePin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAppviewRuntimePin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the actor-runtime pin version for an appview component.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bundleSizeKb]
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPlaceholder
 * @param {ActionParam.PrimitiveType<"string">} runtimePinVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateAppviewRuntimePin extends ActionDefinition<updateAppviewRuntimePin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAppviewRuntimePin';
    description: 'Updates the actor-runtime pin version for an appview component.';
    displayName: 'Update Appview Runtime Pin';
    modifiedEntities: {
      ZuhyoAppviewComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: updateAppviewRuntimePin.ParamsDefinition;
    rid: 'ri.action.update-appview-runtime-pin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-appview-runtime-pin';

    signatures: updateAppviewRuntimePin.Signatures;
  };
  apiName: 'updateAppviewRuntimePin';
  type: 'action';
  unsanitizedApiName: 'update-appview-runtime-pin';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAppviewRuntimePin: updateAppviewRuntimePin = {
  apiName: 'updateAppviewRuntimePin',
  type: 'action',
  unsanitizedApiName: 'update-appview-runtime-pin',
  osdkMetadata: $osdkMetadata,
};
