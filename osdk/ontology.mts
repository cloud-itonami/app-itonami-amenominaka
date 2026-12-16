import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAmenominakaProject = defineObject({
  apiName: "AmenominakaProject",
  displayName: "Amenominaka Project",
  pluralDisplayName: "Amenominaka Projects",
  description: "Top-level project entity representing a scene composition workspace within the Amenominaka app shell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicRev4Code: str(),
    domainSlug: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneComposition = defineObject({
  apiName: "SceneComposition",
  displayName: "Scene Composition",
  pluralDisplayName: "Scene Compositions",
  description: "A scene graph composition containing nodes, materials, and transforms for WebGPU rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    nodeCount: int(),
    boundingRadius: dbl(),
    hasGpuResources: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A configured render pipeline instance that processes scene compositions through render-IR stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    renderMode: str(),
    targetFps: int(),
    isActivated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCameraTimeline = defineObject({
  apiName: "CameraTimeline",
  displayName: "Camera Timeline",
  pluralDisplayName: "Camera Timelines",
  description: "A recorded camera path with keyframes for fly-camera playback and timeline scrubbing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    timelineName: str(),
    keyframeCount: int(),
    durationSeconds: dbl(),
    isLooping: bool(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtensionModule = defineObject({
  apiName: "ExtensionModule",
  displayName: "Extension Module",
  pluralDisplayName: "Extension Modules",
  description: "A loadable extension module registered with the Amenominaka application shell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    moduleVersion: str(),
    isLoaded: bool(),
    loadOrder: int(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportArtifact = defineObject({
  apiName: "ExportArtifact",
  displayName: "Export Artifact",
  pluralDisplayName: "Export Artifacts",
  description: "An exported artifact (glTF, USD, or other format) produced from a scene composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    exportFormat: str(),
    fileSizeBytes: int(),
    exportedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsScene = defineLink({
  apiName: "projectContainsScene",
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

export const linkSceneUsesPipeline = defineLink({
  apiName: "sceneUsesPipeline",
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
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRecordsTimeline = defineLink({
  apiName: "pipelineRecordsTimeline",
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
      apiName: "parentPipeline",
      displayName: "parentPipeline",
      pluralDisplayName: "parentPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectLoadsExtension = defineLink({
  apiName: "projectLoadsExtension",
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

export const linkSceneProducesArtifact = defineLink({
  apiName: "sceneProducesArtifact",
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
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "amenominakaRenderPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "amenominakaRenderPipelineGovernedRecords",
      displayName: "amenominakaRenderPipelineGovernedRecords",
      pluralDisplayName: "amenominakaRenderPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmenominakaProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "amenominakaRenderPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "amenominakaRenderPipelineDomainItems",
      displayName: "amenominakaRenderPipelineDomainItems",
      pluralDisplayName: "amenominakaRenderPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmenominakaProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateRenderPipeline = defineCreateObjectAction({
  objectType: objRenderPipeline,
  apiName: "activate-render-pipeline",
  displayName: "Activate Render Pipeline",
  description: "Activates a render pipeline, enabling it to process scene compositions through the WebGPU render-IR stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    renderMode: reqStr(),
    targetFps: reqInt(),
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
  description: "Creates or updates a scene composition with nodes, materials, and transform hierarchies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    nodeCount: reqInt(),
    boundingRadius: reqDbl(),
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
  description: "Exports a scene composition to glTF or USD format, producing a downloadable artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    exportFormat: reqStr(),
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
  description: "Records a camera path with keyframes for later playback during the render pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    timelineName: reqStr(),
    keyframeCount: reqInt(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterExtensionModule = defineCreateObjectAction({
  objectType: objExtensionModule,
  apiName: "register-extension-module",
  displayName: "Register Extension Module",
  description: "Registers a new extension module with the Amenominaka application shell for loading.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    moduleVersion: reqStr(),
    isLoaded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
