import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerExtensionModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadOrder: {
      displayName: 'LoadOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    milestoneTag: {
      displayName: 'MilestoneTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moduleNamespace: {
      displayName: 'ModuleNamespace';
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
   * Registers a new kotoba extension module into the amenominaka extension loader with milestone tag and load order.
   */
  export interface Params {
    readonly adrReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadOrder: ActionParam.PrimitiveType<'integer'>;

    readonly milestoneTag: ActionParam.PrimitiveType<'string'>;

    readonly moduleNamespace: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new kotoba extension module into the amenominaka extension loader with milestone tag and load order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerExtensionModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerExtensionModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new kotoba extension module into the amenominaka extension loader with milestone tag and load order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} loadOrder
 * @param {ActionParam.PrimitiveType<"string">} milestoneTag
 * @param {ActionParam.PrimitiveType<"string">} moduleNamespace
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerExtensionModule extends ActionDefinition<registerExtensionModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerExtensionModule';
    description: 'Registers a new kotoba extension module into the amenominaka extension loader with milestone tag and load order.';
    displayName: 'Register Extension Module';
    modifiedEntities: {
      ExtensionModule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerExtensionModule.ParamsDefinition;
    rid: 'ri.action.register-extension-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-extension-module';

    signatures: registerExtensionModule.Signatures;
  };
  apiName: 'registerExtensionModule';
  type: 'action';
  unsanitizedApiName: 'register-extension-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerExtensionModule: registerExtensionModule = {
  apiName: 'registerExtensionModule',
  type: 'action',
  unsanitizedApiName: 'register-extension-module',
  osdkMetadata: $osdkMetadata,
};
