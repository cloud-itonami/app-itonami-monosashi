import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestScoreResidual {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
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
    crpsValue: {
      displayName: 'CrpsValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    ingestionTimestamp: {
      displayName: 'IngestionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    logscoreValue: {
      displayName: 'LogscoreValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pinballValue: {
      displayName: 'PinballValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pitValue: {
      displayName: 'PitValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    skillVsBaseline: {
      displayName: 'SkillVsBaseline';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Ingests a new empirical score residual (CRPS, pinball, logscore, skill-vs-baseline, PIT) from mitooshi for a given (actor, baseline) pair.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crpsValue: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly logscoreValue: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinballValue: ActionParam.PrimitiveType<'double'>;

    readonly pitValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly residualId: ActionParam.PrimitiveType<'string'>;

    readonly skillVsBaseline?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new empirical score residual (CRPS, pinball, logscore, skill-vs-baseline, PIT) from mitooshi for a given (actor, baseline) pair.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestScoreResidual.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestScoreResidual.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new empirical score residual (CRPS, pinball, logscore, skill-vs-baseline, PIT) from mitooshi for a given (actor, baseline) pair.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} crpsValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestionTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} logscoreValue
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} pinballValue
 * @param {ActionParam.PrimitiveType<"double">} [pitValue]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} residualId
 * @param {ActionParam.PrimitiveType<"double">} [skillVsBaseline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestScoreResidual extends ActionDefinition<ingestScoreResidual.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestScoreResidual';
    description: 'Ingests a new empirical score residual (CRPS, pinball, logscore, skill-vs-baseline, PIT) from mitooshi for a given (actor, baseline) pair.';
    displayName: 'Ingest Score Residual';
    modifiedEntities: {
      ScoreResidual: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestScoreResidual.ParamsDefinition;
    rid: 'ri.action.ingest-score-residual';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-score-residual';

    signatures: ingestScoreResidual.Signatures;
  };
  apiName: 'ingestScoreResidual';
  type: 'action';
  unsanitizedApiName: 'ingest-score-residual';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestScoreResidual: ingestScoreResidual = {
  apiName: 'ingestScoreResidual',
  type: 'action',
  unsanitizedApiName: 'ingest-score-residual',
  osdkMetadata: $osdkMetadata,
};
