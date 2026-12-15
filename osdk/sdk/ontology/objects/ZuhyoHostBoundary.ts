import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ZuhyoHostBoundary {
  export type PropertyKeys =
    | 'boundaryName'
    | 'consentRequired'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'migrationVersion'
    | 'releaseGateStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatedArtifacts: ZuhyoWasmArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundaryName'
     */
    readonly boundaryName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentRequired'
     */
    readonly consentRequired: $PropType['boolean'] | undefined;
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
     *   display name: 'MigrationVersion'
     */
    readonly migrationVersion: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseGateStatus'
     */
    readonly releaseGateStatus: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ZuhyoHostBoundary, ZuhyoHostBoundary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZuhyoHostBoundary.Props = keyof ZuhyoHostBoundary.Props,
  > = $Osdk.Instance<ZuhyoHostBoundary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZuhyoHostBoundary.Props = keyof ZuhyoHostBoundary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ZuhyoHostBoundary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ZuhyoHostBoundary';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ZuhyoHostBoundary.ObjectSet;
    props: ZuhyoHostBoundary.Props;
    linksType: ZuhyoHostBoundary.Links;
    strictProps: ZuhyoHostBoundary.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ZuhyoHostBoundary';
    description: 'Definition of the app/host boundary governing state, migration, consent, and release gates per the shared office dapps design.';
    displayName: 'Zuhyo Host Boundary';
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
      gatedArtifacts: $ObjectMetadata.Link<ZuhyoWasmArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundaryName'
       */
      boundaryName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentRequired'
       */
      consentRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MigrationVersion'
       */
      migrationVersion: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseGateStatus'
       */
      releaseGateStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ZuhyoHostBoundary';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ZuhyoHostBoundary = {
  type: 'object',
  apiName: 'ZuhyoHostBoundary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ZuhyoHostBoundary',
  },
} satisfies ZuhyoHostBoundary & { internalDoNotUseMetadata: { rid: string } } as ZuhyoHostBoundary;
