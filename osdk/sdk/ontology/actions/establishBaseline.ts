import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishBaseline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baselineId: {
      displayName: 'BaselineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    baselineLabel: {
      displayName: 'BaselineLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    baselineType: {
      displayName: 'BaselineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creationTimestamp: {
      displayName: 'CreationTimestamp';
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
    establishedFlag: {
      displayName: 'EstablishedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    residualId: {
      displayName: 'ResidualId';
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
   * Establishes and locks a new baseline forecast (climatology, persistence, or naive) for use in skill evaluation.
   */
  export interface Params {
    readonly baselineId: ActionParam.PrimitiveType<'string'>;

    readonly baselineLabel: ActionParam.PrimitiveType<'string'>;

    readonly baselineType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly establishedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly residualId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes and locks a new baseline forecast (climatology, persistence, or naive) for use in skill evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishBaseline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishBaseline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes and locks a new baseline forecast (climatology, persistence, or naive) for use in skill evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} baselineId
 * @param {ActionParam.PrimitiveType<"string">} baselineLabel
 * @param {ActionParam.PrimitiveType<"string">} baselineType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} creationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [establishedFlag]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [residualId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishBaseline extends ActionDefinition<establishBaseline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishBaseline';
    description: 'Establishes and locks a new baseline forecast (climatology, persistence, or naive) for use in skill evaluation.';
    displayName: 'Establish Baseline';
    modifiedEntities: {
      BaselineForecast: {
        created: true;
        modified: false;
      };
    };
    parameters: establishBaseline.ParamsDefinition;
    rid: 'ri.action.establish-baseline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-baseline';

    signatures: establishBaseline.Signatures;
  };
  apiName: 'establishBaseline';
  type: 'action';
  unsanitizedApiName: 'establish-baseline';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishBaseline: establishBaseline = {
  apiName: 'establishBaseline',
  type: 'action',
  unsanitizedApiName: 'establish-baseline',
  osdkMetadata: $osdkMetadata,
};
