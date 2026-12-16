import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateBandCoherence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandId: {
      displayName: 'BandId';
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
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    coherenceRatio: {
      displayName: 'CoherenceRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    coherentFlag: {
      displayName: 'CoherentFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ensembleP10: {
      displayName: 'EnsembleP10';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ensembleP50: {
      displayName: 'EnsembleP50';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ensembleP90: {
      displayName: 'EnsembleP90';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Cross-checks a computed skill band against the tsuchifumi system-dynamics ensemble to detect width incoherence.
   */
  export interface Params {
    readonly bandId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly coherenceRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly coherentFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly ensembleP10: ActionParam.PrimitiveType<'double'>;

    readonly ensembleP50: ActionParam.PrimitiveType<'double'>;

    readonly ensembleP90: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cross-checks a computed skill band against the tsuchifumi system-dynamics ensemble to detect width incoherence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateBandCoherence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateBandCoherence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cross-checks a computed skill band against the tsuchifumi system-dynamics ensemble to detect width incoherence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bandId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [coherenceRatio]
 * @param {ActionParam.PrimitiveType<"boolean">} [coherentFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} ensembleP10
 * @param {ActionParam.PrimitiveType<"double">} ensembleP50
 * @param {ActionParam.PrimitiveType<"double">} ensembleP90
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateBandCoherence extends ActionDefinition<validateBandCoherence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateBandCoherence';
    description: 'Cross-checks a computed skill band against the tsuchifumi system-dynamics ensemble to detect width incoherence.';
    displayName: 'Validate Band Coherence';
    modifiedEntities: {
      BandCoherenceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: validateBandCoherence.ParamsDefinition;
    rid: 'ri.action.validate-band-coherence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-band-coherence';

    signatures: validateBandCoherence.Signatures;
  };
  apiName: 'validateBandCoherence';
  type: 'action';
  unsanitizedApiName: 'validate-band-coherence';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateBandCoherence: validateBandCoherence = {
  apiName: 'validateBandCoherence',
  type: 'action',
  unsanitizedApiName: 'validate-band-coherence',
  osdkMetadata: $osdkMetadata,
};
