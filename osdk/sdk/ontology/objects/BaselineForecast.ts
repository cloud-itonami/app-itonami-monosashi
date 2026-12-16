import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScoreResidual } from './ScoreResidual.js';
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

export namespace BaselineForecast {
  export type PropertyKeys =
    | 'baselineId'
    | 'baselineLabel'
    | 'baselineType'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'creationTimestamp'
    | 'egressPermitted'
    | 'establishedFlag'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'residualId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly basisResidual: $SingleLinkAccessor<ScoreResidual>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BaselineId'
     */
    readonly baselineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BaselineLabel'
     */
    readonly baselineLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaselineType'
     */
    readonly baselineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreationTimestamp'
     */
    readonly creationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstablishedFlag'
     */
    readonly establishedFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResidualId'
     */
    readonly residualId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BaselineForecast, BaselineForecast.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BaselineForecast.Props = keyof BaselineForecast.Props,
  > = $Osdk.Instance<BaselineForecast, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BaselineForecast.Props = keyof BaselineForecast.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BaselineForecast extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BaselineForecast';
  primaryKeyApiName: 'baselineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BaselineForecast.ObjectSet;
    props: BaselineForecast.Props;
    linksType: BaselineForecast.Links;
    strictProps: BaselineForecast.StrictProps;
    requiredProps: 'baselineId';
    apiName: 'BaselineForecast';
    description: 'A climatology or reference baseline against which actor forecasts are scored; skill is never pooled across different baselines.';
    displayName: 'Baseline Forecast';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      basisResidual: $ObjectMetadata.Link<ScoreResidual, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'baselineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BaselineId'
       */
      baselineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineLabel'
       */
      baselineLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineType'
       */
      baselineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreationTimestamp'
       */
      creationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstablishedFlag'
       */
      establishedFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResidualId'
       */
      residualId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BaselineForecast';
    status: 'ACTIVE';
    titleProperty: 'baselineId';
    type: 'object';
    visibility: undefined;
  };
}

export const BaselineForecast = {
  type: 'object',
  apiName: 'BaselineForecast',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'baselineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BaselineForecast',
  },
} satisfies BaselineForecast & { internalDoNotUseMetadata: { rid: string } } as BaselineForecast;
