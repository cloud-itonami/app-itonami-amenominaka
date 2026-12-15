export const REPO_FULL_NAME = "cloud-itonami/app-itonami-amenominaka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-amenominaka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amenominakaappshell" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAmenominaka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Amenominaka App Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba amenominaka app shell, extension loader, scene composition, render pipeline, and export subsystems." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/amenominaka-app-shell-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AmenominakaProject": "entityId",
  "SceneComposition": "entityId",
  "RenderPipeline": "entityId",
  "ExtensionModule": "entityId",
  "ExportArtifact": "entityId",
  "CameraTimeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-extension-module": {
    "objectType": "ExtensionModule",
    "primaryKey": "entityId"
  },
  "compose-scene": {
    "objectType": "SceneComposition",
    "primaryKey": "entityId"
  },
  "export-scene-artifact": {
    "objectType": "ExportArtifact",
    "primaryKey": "entityId"
  },
  "record-camera-timeline": {
    "objectType": "CameraTimeline",
    "primaryKey": "entityId"
  },
  "activate-render-pipeline": {
    "objectType": "RenderPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
