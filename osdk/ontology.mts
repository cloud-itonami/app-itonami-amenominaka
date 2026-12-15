import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-amenominaka under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAmenominakaProject = defineObject({
  apiName: "AmenominakaProject",
  displayName: "Amenominaka Project",
  pluralDisplayName: "Amenominaka Projects",
  description: "Top-level project entity representing the amenominaka app shell and its extension registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicRev4Code: str(),
    domainCategory: str(),
    version: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneComposition = defineObject({
  apiName: "SceneComposition",
  displayName: "Scene Composition",
  pluralDisplayName: "Scene Compositions",
  description: "A composed scene built from BIM building primitives, terrain, vegetation, and atmosphere layers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    bimBuildingCount: int(),
    terrainEnabled: bool(),
    vegetationEnabled: bool(),
    atmosphereEnabled: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "WebGPU render intermediate representation pipeline including M2 smoke test and post-processing stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    webgpuAdapter: str(),
    postFxEnabled: bool(),
    frameBudgetMs: dbl(),
    lastRenderAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtensionModule = defineObject({
  apiName: "ExtensionModule",
  displayName: "Extension Module",
  pluralDisplayName: "Extension Modules",
  description: "A loaded kotoba extension module registered through the application extension loader (M3).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleNamespace: str(),
    milestoneTag: str(),
    loadOrder: int(),
    isActive: bool(),
    adrReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportArtifact = defineObject({
  apiName: "ExportArtifact",
  displayName: "Export Artifact",
  pluralDisplayName: "Export Artifacts",
  description: "An exported scene artifact in USD or glTF format produced by the export subsystems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    format: str(),
    sourceSceneId: str(),
    fileSizeBytes: int(),
    exportedAt: ts(),
    validationPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCameraTimeline = defineObject({
  apiName: "CameraTimeline",
  displayName: "Camera Timeline",
  pluralDisplayName: "Camera Timelines",
  description: "A recorded camera path with keyframes for playback and fly-camera navigation (M8/M9).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    timelineName: str(),
    keyframeCount: int(),
    cameraMode: str(),
    playbackSpeed: dbl(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsSceneComposition = defineLink({
  apiName: "containsSceneComposition",
  one: {
    object: objAmenominakaProject,
    metadata: {
      apiName: "sceneCompositions",
      displayName: "sceneCompositions",
      pluralDisplayName: "sceneCompositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneComposition,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedsRenderPipeline = defineLink({
  apiName: "feedsRenderPipeline",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "renderPipelines",
      displayName: "renderPipelines",
      pluralDisplayName: "renderPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPipeline,
    metadata: {
      apiName: "sourceScene",
      displayName: "sourceScene",
      pluralDisplayName: "sourceScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistersExtension = defineLink({
  apiName: "registersExtension",
  one: {
    object: objAmenominakaProject,
    metadata: {
      apiName: "extensionModules",
      displayName: "extensionModules",
      pluralDisplayName: "extensionModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtensionModule,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesExport = defineLink({
  apiName: "producesExport",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "exportArtifacts",
      displayName: "exportArtifacts",
      pluralDisplayName: "exportArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportArtifact,
    metadata: {
      apiName: "sourceScene",
      displayName: "sourceScene",
      pluralDisplayName: "sourceScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrivesTimeline = defineLink({
  apiName: "drivesTimeline",
  one: {
    object: objRenderPipeline,
    metadata: {
      apiName: "cameraTimelines",
      displayName: "cameraTimelines",
      pluralDisplayName: "cameraTimelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCameraTimeline,
    metadata: {
      apiName: "drivingPipeline",
      displayName: "drivingPipeline",
      pluralDisplayName: "drivingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterExtensionModule = defineCreateObjectAction({
  objectType: objExtensionModule,
  apiName: "register-extension-module",
  displayName: "Register Extension Module",
  description: "Registers a new kotoba extension module into the amenominaka extension loader with milestone tag and load order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleNamespace: reqStr(),
    milestoneTag: reqStr(),
    loadOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComposeScene = defineCreateObjectAction({
  objectType: objSceneComposition,
  apiName: "compose-scene",
  displayName: "Compose Scene",
  description: "Composes a new scene by assembling BIM building, terrain, vegetation, and atmosphere layers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    bimBuildingCount: reqInt(),
    terrainEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportSceneArtifact = defineCreateObjectAction({
  objectType: objExportArtifact,
  apiName: "export-scene-artifact",
  displayName: "Export Scene Artifact",
  description: "Exports the current scene composition to USD or glTF format and runs post-export validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    format: reqStr(),
    sourceSceneId: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCameraTimeline = defineCreateObjectAction({
  objectType: objCameraTimeline,
  apiName: "record-camera-timeline",
  displayName: "Record Camera Timeline",
  description: "Records a camera path with keyframes from the current render pipeline view for later playback.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    timelineName: reqStr(),
    keyframeCount: reqInt(),
    cameraMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRenderPipeline = defineCreateObjectAction({
  objectType: objRenderPipeline,
  apiName: "activate-render-pipeline",
  displayName: "Activate Render Pipeline",
  description: "Activates a render pipeline stage (M2 smoke test, M4 stress, or production) and begins WebGPU frame rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    webgpuAdapter: reqStr(),
    postFxEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
