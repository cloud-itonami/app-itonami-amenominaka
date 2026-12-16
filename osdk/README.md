<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-amenominaka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-amenominaka-v1`
- **Display Name**: Amenominaka Render Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `amenominakaRenderPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `amenominakaRenderPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AmenominakaProject` (PK: `entityId`) — Top-level project entity representing a scene composition workspace within the Amenominaka app shell.
- `SceneComposition` (PK: `entityId`) — A scene graph composition containing nodes, materials, and transforms for WebGPU rendering.
- `RenderPipeline` (PK: `entityId`) — A configured render pipeline instance that processes scene compositions through render-IR stages.
- `CameraTimeline` (PK: `entityId`) — A recorded camera path with keyframes for fly-camera playback and timeline scrubbing.
- `ExtensionModule` (PK: `entityId`) — A loadable extension module registered with the Amenominaka application shell.
- `ExportArtifact` (PK: `entityId`) — An exported artifact (glTF, USD, or other format) produced from a scene composition.
