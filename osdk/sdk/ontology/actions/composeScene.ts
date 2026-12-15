import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace composeScene {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    atmosphereEnabled: {
      displayName: 'AtmosphereEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    bimBuildingCount: {
      displayName: 'BimBuildingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sceneName: {
      displayName: 'SceneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    terrainEnabled: {
      displayName: 'TerrainEnabled';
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
    vegetationEnabled: {
      displayName: 'VegetationEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Composes a new scene by assembling BIM building, terrain, vegetation, and atmosphere layers.
   */
  export interface Params {
    readonly atmosphereEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly bimBuildingCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly terrainEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vegetationEnabled?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Composes a new scene by assembling BIM building, terrain, vegetation, and atmosphere layers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: composeScene.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<composeScene.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Composes a new scene by assembling BIM building, terrain, vegetation, and atmosphere layers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [atmosphereEnabled]
 * @param {ActionParam.PrimitiveType<"integer">} bimBuildingCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"boolean">} terrainEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [vegetationEnabled]
 */
export interface composeScene extends ActionDefinition<composeScene.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'composeScene';
    description: 'Composes a new scene by assembling BIM building, terrain, vegetation, and atmosphere layers.';
    displayName: 'Compose Scene';
    modifiedEntities: {
      SceneComposition: {
        created: true;
        modified: false;
      };
    };
    parameters: composeScene.ParamsDefinition;
    rid: 'ri.action.compose-scene';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compose-scene';

    signatures: composeScene.Signatures;
  };
  apiName: 'composeScene';
  type: 'action';
  unsanitizedApiName: 'compose-scene';
  osdkMetadata: typeof $osdkMetadata;
}

export const composeScene: composeScene = {
  apiName: 'composeScene',
  type: 'action',
  unsanitizedApiName: 'compose-scene',
  osdkMetadata: $osdkMetadata,
};
