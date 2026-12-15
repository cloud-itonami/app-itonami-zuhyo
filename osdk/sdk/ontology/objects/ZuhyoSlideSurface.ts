import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ZuhyoDeck } from './ZuhyoDeck.js';
import type { ZuhyoWasmArtifact } from './ZuhyoWasmArtifact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ZuhyoSlideSurface {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isInteractive'
    | 'renderMode'
    | 'surfaceIndex'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasmModulePath';

  export interface Links {
    readonly backingArtifacts: ZuhyoWasmArtifact.ObjectSet;
    readonly parentDeck: $SingleLinkAccessor<ZuhyoDeck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsInteractive'
     */
    readonly isInteractive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenderMode'
     */
    readonly renderMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceIndex'
     */
    readonly surfaceIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WasmModulePath'
     */
    readonly wasmModulePath: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ZuhyoSlideSurface, ZuhyoSlideSurface.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZuhyoSlideSurface.Props = keyof ZuhyoSlideSurface.Props,
  > = $Osdk.Instance<ZuhyoSlideSurface, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZuhyoSlideSurface.Props = keyof ZuhyoSlideSurface.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ZuhyoSlideSurface extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ZuhyoSlideSurface';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ZuhyoSlideSurface.ObjectSet;
    props: ZuhyoSlideSurface.Props;
    linksType: ZuhyoSlideSurface.Links;
    strictProps: ZuhyoSlideSurface.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ZuhyoSlideSurface';
    description: 'A single rendered slide surface within a Zuhyo deck, backed by a Wasm module.';
    displayName: 'Zuhyo Slide Surface';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      backingArtifacts: $ObjectMetadata.Link<ZuhyoWasmArtifact, true>;
      parentDeck: $ObjectMetadata.Link<ZuhyoDeck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsInteractive'
       */
      isInteractive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenderMode'
       */
      renderMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceIndex'
       */
      surfaceIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WasmModulePath'
       */
      wasmModulePath: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ZuhyoSlideSurface';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ZuhyoSlideSurface = {
  type: 'object',
  apiName: 'ZuhyoSlideSurface',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ZuhyoSlideSurface',
  },
} satisfies ZuhyoSlideSurface & { internalDoNotUseMetadata: { rid: string } } as ZuhyoSlideSurface;
