import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerForecastActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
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
    domainScope: {
      displayName: 'DomainScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new predictive actor into the monosashi yardstick for ongoing skill evaluation.
   */
  export interface Params {
    readonly activationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainScope: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new predictive actor into the monosashi yardstick for ongoing skill evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerForecastActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerForecastActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new predictive actor into the monosashi yardstick for ongoing skill evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainScope
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerForecastActor extends ActionDefinition<registerForecastActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerForecastActor';
    description: 'Registers a new predictive actor into the monosashi yardstick for ongoing skill evaluation.';
    displayName: '予測主体登録 (Register Forecast Actor)';
    modifiedEntities: {
      ForecastActor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerForecastActor.ParamsDefinition;
    rid: 'ri.action.register-forecast-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-forecast-actor';

    signatures: registerForecastActor.Signatures;
  };
  apiName: 'registerForecastActor';
  type: 'action';
  unsanitizedApiName: 'register-forecast-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerForecastActor: registerForecastActor = {
  apiName: 'registerForecastActor',
  type: 'action',
  unsanitizedApiName: 'register-forecast-actor',
  osdkMetadata: $osdkMetadata,
};
