import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRenderPipeline {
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
    frameBudgetMs: {
      displayName: 'FrameBudgetMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRenderAt: {
      displayName: 'LastRenderAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postFxEnabled: {
      displayName: 'PostFxEnabled';
      multiplicity: false;
      nullable: false;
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
    webgpuAdapter: {
      displayName: 'WebgpuAdapter';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a render pipeline stage (M2 smoke test, M4 stress, or production) and begins WebGPU frame rendering.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameBudgetMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRenderAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineStage: ActionParam.PrimitiveType<'string'>;

    readonly postFxEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly webgpuAdapter: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a render pipeline stage (M2 smoke test, M4 stress, or production) and begins WebGPU frame rendering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRenderPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRenderPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a render pipeline stage (M2 smoke test, M4 stress, or production) and begins WebGPU frame rendering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [frameBudgetMs]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRenderAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineStage
 * @param {ActionParam.PrimitiveType<"boolean">} postFxEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} webgpuAdapter
 */
export interface activateRenderPipeline extends ActionDefinition<activateRenderPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRenderPipeline';
    description: 'Activates a render pipeline stage (M2 smoke test, M4 stress, or production) and begins WebGPU frame rendering.';
    displayName: 'Activate Render Pipeline';
    modifiedEntities: {
      RenderPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRenderPipeline.ParamsDefinition;
    rid: 'ri.action.activate-render-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-render-pipeline';

    signatures: activateRenderPipeline.Signatures;
  };
  apiName: 'activateRenderPipeline';
  type: 'action';
  unsanitizedApiName: 'activate-render-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRenderPipeline: activateRenderPipeline = {
  apiName: 'activateRenderPipeline',
  type: 'action',
  unsanitizedApiName: 'activate-render-pipeline',
  osdkMetadata: $osdkMetadata,
};
