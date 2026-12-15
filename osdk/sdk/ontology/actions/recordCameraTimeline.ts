import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCameraTimeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cameraMode: {
      displayName: 'CameraMode';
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
    keyframeCount: {
      displayName: 'KeyframeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    playbackSpeed: {
      displayName: 'PlaybackSpeed';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    timelineName: {
      displayName: 'TimelineName';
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
   * Records a camera path with keyframes from the current render pipeline view for later playback.
   */
  export interface Params {
    readonly cameraMode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keyframeCount: ActionParam.PrimitiveType<'integer'>;

    readonly playbackSpeed?: ActionParam.PrimitiveType<'double'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly timelineName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a camera path with keyframes from the current render pipeline view for later playback.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCameraTimeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCameraTimeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a camera path with keyframes from the current render pipeline view for later playback.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cameraMode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} keyframeCount
 * @param {ActionParam.PrimitiveType<"double">} [playbackSpeed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} timelineName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCameraTimeline extends ActionDefinition<recordCameraTimeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCameraTimeline';
    description: 'Records a camera path with keyframes from the current render pipeline view for later playback.';
    displayName: 'Record Camera Timeline';
    modifiedEntities: {
      CameraTimeline: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCameraTimeline.ParamsDefinition;
    rid: 'ri.action.record-camera-timeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-camera-timeline';

    signatures: recordCameraTimeline.Signatures;
  };
  apiName: 'recordCameraTimeline';
  type: 'action';
  unsanitizedApiName: 'record-camera-timeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCameraTimeline: recordCameraTimeline = {
  apiName: 'recordCameraTimeline',
  type: 'action',
  unsanitizedApiName: 'record-camera-timeline',
  osdkMetadata: $osdkMetadata,
};
