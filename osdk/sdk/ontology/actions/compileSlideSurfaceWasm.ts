import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileSlideSurfaceWasm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isInteractive: {
      displayName: 'IsInteractive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderMode: {
      displayName: 'RenderMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceIndex: {
      displayName: 'SurfaceIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    wasmModulePath: {
      displayName: 'WasmModulePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Invokes Amu selfhost to compile a slide surface into a Wasm artifact.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInteractive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderMode: ActionParam.PrimitiveType<'string'>;

    readonly surfaceIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmModulePath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes Amu selfhost to compile a slide surface into a Wasm artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileSlideSurfaceWasm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileSlideSurfaceWasm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes Amu selfhost to compile a slide surface into a Wasm artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInteractive]
 * @param {ActionParam.PrimitiveType<"string">} renderMode
 * @param {ActionParam.PrimitiveType<"integer">} surfaceIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmModulePath
 */
export interface compileSlideSurfaceWasm extends ActionDefinition<compileSlideSurfaceWasm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileSlideSurfaceWasm';
    description: 'Invokes Amu selfhost to compile a slide surface into a Wasm artifact.';
    displayName: 'Compile Slide Surface Wasm';
    modifiedEntities: {
      ZuhyoSlideSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: compileSlideSurfaceWasm.ParamsDefinition;
    rid: 'ri.action.compile-slide-surface-wasm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-slide-surface-wasm';

    signatures: compileSlideSurfaceWasm.Signatures;
  };
  apiName: 'compileSlideSurfaceWasm';
  type: 'action';
  unsanitizedApiName: 'compile-slide-surface-wasm';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileSlideSurfaceWasm: compileSlideSurfaceWasm = {
  apiName: 'compileSlideSurfaceWasm',
  type: 'action',
  unsanitizedApiName: 'compile-slide-surface-wasm',
  osdkMetadata: $osdkMetadata,
};
