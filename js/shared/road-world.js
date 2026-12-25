// Shared curved road, terrain, camera limits, and stream helpers for demos 1 and 2.
export function createRoadWorld(THREE, scene, camera, controls) {
// Shared outdoor road and terrain generation for demos 1 and 2.
const roadGroup = new THREE.Group();
scene.add(roadGroup);
// Seeded random streams keep procedural placements repeatable.
function seededRandom(seed) {
    let value = seed % 2147483647;
    return () => {
        value = value * 16807 % 2147483647;
        return (value - 1) / 2147483646;
    };
}
function randomRoadZ(random) {
    return roadStartZ + random() * (roadEndZ - roadStartZ);
}
// Build the curved road path from seeded turn profiles.
const roadRandom = seededRandom(2026);
const roadStartZ = -180;
const roadEndZ = 180;
let roadCameraZ = 60;
const roadSegmentCount = (roadEndZ - roadStartZ) / 20;
const roadHeadings = new Array(roadSegmentCount).fill(0);
let turnDirection = roadRandom() < 0.5 ? -1 : 1;
const minimumTurnLength = 3;
const maximumTurnLength = 7;
const mainTurnStart = 3 + Math.floor(roadRandom() * 4);
const maximumTurnForPath = Math.min(
    maximumTurnLength,
    roadHeadings.length - mainTurnStart - 3
);
const mainTurnLength = minimumTurnLength + Math.floor(
    roadRandom() * (maximumTurnForPath - minimumTurnLength + 1)
);
const mainTurnPeak = (30 + Math.pow(roadRandom(), 2.2) * 50) * Math.PI / 180;
for (let offset = 0; offset < mainTurnLength; offset++) {
    const progress = (offset + 1) / (mainTurnLength + 1);
    const amount = Math.sin(Math.PI * progress);
    roadHeadings[mainTurnStart + offset] = turnDirection * mainTurnPeak * amount;
}
// Add subtle secondary curves to otherwise straight road runs.
const lowCurveRandom = seededRandom(4781);
const lowCurveProfile = [0.35, 0.75, 0.75, 0.35];
const lowCurvePadding = 3;
const straightRuns = [];
for (let i = 1; i < roadHeadings.length - 1;) {
    if (roadHeadings[i] !== 0) {
        i++;
        continue;
    }
    const start = i;
    while (i < roadHeadings.length - 1 && roadHeadings[i] === 0) i++;
    if (i - start >= lowCurveProfile.length + lowCurvePadding * 2) {
        straightRuns.push([start, i]);
    }
}
if (straightRuns.length > 0 && lowCurveRandom() < 0.85) {
    const [runStart, runEnd] = straightRuns[Math.floor(lowCurveRandom() * straightRuns.length)];
    const start = runStart + lowCurvePadding + Math.floor(
        lowCurveRandom()
        * (runEnd - runStart - lowCurveProfile.length - lowCurvePadding * 2 + 1)
    );
    const peak = (1 + lowCurveRandom() * 7) * Math.PI / 180;
    const direction = lowCurveRandom() < 0.5 ? -1 : 1;
    lowCurveProfile.forEach((amount, offset) => {
        roadHeadings[start + offset] = direction * peak * amount;
    });
}
const roadTurnHeadings = roadHeadings.slice();
const longCurveRandom = seededRandom(9167);
const longMildCurveProfile = [
    0.08, 0.16, 0.28, 0.44, 0.62, 0.8, 0.93, 1, 1,
    1, 0.93, 0.8, 0.62, 0.44, 0.28, 0.16, 0.08, 0
];
const longCurvePeak = (2 + longCurveRandom() * 2) * Math.PI / 180;
const longCurveDirection = longCurveRandom() < 0.5 ? -1 : 1;
longMildCurveProfile.forEach((amount, index) => {
    roadHeadings[index] += longCurveDirection * longCurvePeak * amount;
});
const roadControlPoints = [];
let roadX = 0;
let roadWorldZ = roadStartZ;
for (let i = 0; i <= roadSegmentCount; i++) {
    roadControlPoints.push(new THREE.Vector3(roadX, 0, roadWorldZ));
    if (i < roadSegmentCount) {
        roadX += Math.sin(roadHeadings[i]) * 20;
        roadWorldZ += Math.cos(roadHeadings[i]) * 20;
    }
}
const hillLoopStart = roadControlPoints[0];
const hillLoopEnd = roadControlPoints[roadControlPoints.length - 1];
const hillLoopDeltaX = hillLoopEnd.x - hillLoopStart.x;
const hillLoopDeltaZ = hillLoopEnd.z - hillLoopStart.z;
const hillLoopLengthSquared = hillLoopDeltaX * hillLoopDeltaX + hillLoopDeltaZ * hillLoopDeltaZ;
// Generate gentler rolling hills with varied grades and longer flat stretches.
const hillRandom = seededRandom(7319);
const hills = [];
let hillSign = hillRandom() < 0.5 ? -1 : 1;
for (let i = 4; i < roadControlPoints.length - 4;) {
    const center = roadControlPoints[i];
    const direction = new THREE.Vector2(
        roadControlPoints[i + 1].x - roadControlPoints[i - 1].x,
        roadControlPoints[i + 1].z - roadControlPoints[i - 1].z
    ).normalize();
    const alongRadius = 24 + hillRandom() * 66;
    const acrossRadius = 55 + hillRandom() * 31;
    hills.push({
        x: center.x,
        z: center.z,
        directionX: direction.x,
        directionZ: direction.y,
        alongRadius,
        acrossRadius,
        height: hillSign * (0.8 + hillRandom() * 1.7),
        inverseAlongVariance: 1 / (alongRadius * alongRadius),
        inverseAcrossVariance: 1 / (acrossRadius * acrossRadius),
        extentX: 5 * Math.hypot(
            alongRadius * direction.x,
            acrossRadius * direction.y
        ),
        extentZ: 5 * Math.hypot(
            alongRadius * direction.y,
            acrossRadius * direction.x
        )
    });
    if (hillRandom() < 0.5) hillSign *= -1;
    i += 6 + Math.floor(hillRandom() * 5);
}
function hillHeightAt(x, z) {
    let height = 0;
    const relativeX = x - hillLoopStart.x;
    const relativeZ = z - hillLoopStart.z;
    const loopOffset = Math.round(
        (relativeX * hillLoopDeltaX + relativeZ * hillLoopDeltaZ) / hillLoopLengthSquared
    );
    for (const hill of hills) {
        for (let tile = loopOffset - 1; tile <= loopOffset + 1; tile++) {
            const dx = x - (hill.x + tile * hillLoopDeltaX);
            const dz = z - (hill.z + tile * hillLoopDeltaZ);
            if (Math.abs(dx) > hill.extentX || Math.abs(dz) > hill.extentZ) continue;
            const along = dx * hill.directionX + dz * hill.directionZ;
            const across = dx * hill.directionZ - dz * hill.directionX;
            const distance = along * along * hill.inverseAlongVariance
                + across * across * hill.inverseAcrossVariance;
            // The omitted Gaussian tail is less than 0.000004 of peak height.
            if (distance < 25) height += hill.height * Math.exp(-0.5 * distance);
        }
    }
    return height;
}
// Shared road coordinates drive scenery placement, terrain height, and camera poses.
const roadPath = new THREE.CatmullRomCurve3(roadControlPoints, false, 'catmullrom', 0.5);
function roadCenterAt(z) {
    const progress = THREE.MathUtils.clamp((z - roadStartZ) / (roadEndZ - roadStartZ), 0, 1);
    const center = roadPath.getPoint(progress);
    center.y = hillHeightAt(center.x, center.z);
    return center;
}
const roadLoopDelta = roadCenterAt(roadEndZ).sub(roadCenterAt(roadStartZ));
function roadCenterAtWrappedLocal(z) {
    const loopLength = roadEndZ - roadStartZ;
    const relative = z - roadStartZ;
    const loopIndex = Math.floor(relative / loopLength);
    const wrappedZ = roadStartZ + relative - loopIndex * loopLength;
    return roadCenterAt(wrappedZ)
        .addScaledVector(roadLoopDelta, loopIndex);
}
function roadCenterAtWrapped(z) {
    return roadCenterAtWrappedLocal(z).add(roadGroup.position);
}
const cameraYawLimit = THREE.MathUtils.degToRad(45);
function constrainCameraToRoad(cameraCenter, targetCenter) {
    const heading = Math.atan2(
        cameraCenter.x - targetCenter.x,
        cameraCenter.z - targetCenter.z
    );
    const distance = cameraCenter.distanceTo(targetCenter);
    const polarAngle = Math.acos(THREE.MathUtils.clamp(
        (cameraCenter.y - targetCenter.y) / distance,
        -1,
        1
    ));
    controls.minAzimuthAngle = heading - cameraYawLimit;
    controls.maxAzimuthAngle = heading + cameraYawLimit;
    controls.maxPolarAngle = THREE.MathUtils.clamp(
        polarAngle,
        roadCameraMinPolarAngle,
        roadCameraMaxPolarAngle
    );
    return heading;
}
function roadPointAt(z, lateralOffset) {
    const center = roadCenterAtWrappedLocal(z);
    const before = roadCenterAtWrappedLocal(z - 0.1);
    const after = roadCenterAtWrappedLocal(z + 0.1);
    const slope = (after.x - before.x) / (after.z - before.z);
    const lateralX = 1 / Math.sqrt(1 + slope * slope);
    const lateralZ = -slope * lateralX;
    const x = center.x + lateralX * lateralOffset;
    const pointZ = center.z + lateralZ * lateralOffset;
    return new THREE.Vector3(x, hillHeightAt(x, pointZ), pointZ);
}
const roadCameraLateralOffset = 2.5;
const roadCameraHeight = 1.4;
const roadCameraLookAhead = 12;
const roadCameraPitchUp = THREE.MathUtils.degToRad(1);
const roadCameraMinPolarAngle = Math.PI / 2 - THREE.MathUtils.degToRad(20);
const roadCameraMaxPolarAngle = Math.PI / 2 + roadCameraPitchUp;
function roadCameraPoseAt(z) {
    const cameraPosition = roadPointAt(z, roadCameraLateralOffset).add(roadGroup.position);
    cameraPosition.y += roadCameraHeight;
    const targetPosition = roadPointAt(z - roadCameraLookAhead, roadCameraLateralOffset)
        .add(roadGroup.position);
    const horizontalDistance = Math.hypot(
        targetPosition.x - cameraPosition.x,
        targetPosition.z - cameraPosition.z
    );
    targetPosition.y = cameraPosition.y
        + Math.tan(roadCameraPitchUp) * horizontalDistance;
    return { cameraPosition, targetPosition };
}
function roadCameraDefaultPoseAt(z) {
    const pose = roadCameraPoseAt(z);
    const heading = Math.atan2(
        pose.cameraPosition.x - pose.targetPosition.x,
        pose.cameraPosition.z - pose.targetPosition.z
    );
    const distance = pose.cameraPosition.distanceTo(pose.targetPosition);
    const polarAngle = Math.acos(THREE.MathUtils.clamp(
        (pose.cameraPosition.y - pose.targetPosition.y) / distance,
        -1,
        1
    ));
    const defaultPolarAngle = THREE.MathUtils.clamp(
        polarAngle,
        roadCameraMinPolarAngle,
        roadCameraMaxPolarAngle
    );
    const horizontalOffset = distance * Math.sin(defaultPolarAngle);
return {
        cameraPosition: new THREE.Vector3(
            pose.targetPosition.x + Math.sin(heading) * horizontalOffset,
            pose.targetPosition.y + distance * Math.cos(defaultPolarAngle),
            pose.targetPosition.z + Math.cos(heading) * horizontalOffset
        ),
        targetPosition: pose.targetPosition
    };
}
function keepRoadCameraAboveGround() {
    const localX = camera.position.x - roadGroup.position.x;
    const localZ = camera.position.z - roadGroup.position.z;
    const groundY = hillHeightAt(localX, localZ) + roadGroup.position.y;
    const minimumCameraY = groundY + 1.25;
    if (camera.position.y < minimumCameraY) {
        camera.position.y = minimumCameraY;
        camera.lookAt(controls.target);
    }
}
// Distribute roadside trees in staggered rows for both outdoor demos.
function forestTreePosition(index, random, rowOffsets, rowCounts) {
    const sideIndex = index % 2;
    let rowSlot = Math.floor(index / 2);
    let rowIndex = 0;
    while (rowSlot >= rowCounts[rowIndex]) {
        rowSlot -= rowCounts[rowIndex];
        rowIndex++;
    }
    const slotsPerRow = rowCounts[rowIndex];
    const spacing = (roadEndZ - roadStartZ) / slotsPerRow;
    const rowPhase = (rowIndex - (rowOffsets.length - 1) / 2) * 0.45;
    const sidePhase = (sideIndex - 0.5) * 0.35;
    const z = roadStartZ + (rowSlot + 0.5) * spacing + rowPhase + sidePhase
        + (random() - 0.5) * 0.9;
    const side = sideIndex === 0 ? -1 : 1;
    const lateralOffset = rowOffsets[rowIndex] + (random() - 0.5) * 2;
    return { point: roadPointAt(z, side * lateralOffset), rowIndex };
}
// Shared roadside volume fog blends toward each demo's horizon color.
const fogMaterials = [];
const roadsideFogVolumes = [];
const fogToneByScene = {
    road: 0x394b54,
    christmas: 0x141923
};
const sceneBackgroundColors = {
    road: 0x3b4e56,
    christmas: fogToneByScene.christmas,
    hamster: 0x283047,
    testing: 0x456177
};
const horizonFogDensity = 0.005;
const hamsterHorizonFogDensity = 0.01;
function applyFogEnabledState(currentScene, fogEnabled) {
    roadsideFogVolumes.forEach(fogVolumes => {
        fogVolumes.visible = fogEnabled;
    });
    const usesSceneHorizonFog = currentScene === 'road'
        || currentScene === 'christmas'
        || currentScene === 'hamster';
    const fogDensity = currentScene === 'hamster'
        ? hamsterHorizonFogDensity
        : horizonFogDensity;
    scene.fog = fogEnabled && usesSceneHorizonFog
        ? new THREE.FogExp2(scene.background, fogDensity)
        : null;
}
function addRoadsideFog(group, seed, color, horizonColor) {
    const fogCount = 32;
    const random = seededRandom(seed);
    const fogMaterial = new THREE.ShaderMaterial({
        uniforms: {
            cameraLocalPosition: { value: new THREE.Vector3() },
            fogColor: { value: new THREE.Color(color) },
            horizonFogColor: { value: new THREE.Color(horizonColor) },
            sampleCount: { value: 4 },
            fineDetailStrength: { value: 0.04 },
            microDetailStrength: { value: 0.0 }
        },
        vertexShader: `
            uniform vec3 cameraLocalPosition;
            varying vec3 vLocalPosition;
            varying vec3 vLocalCameraPosition;
            varying float vFogDistance;
            varying float vFogDistanceFade;
            void main() {
                vec3 axisX = instanceMatrix[0].xyz;
                vec3 axisY = instanceMatrix[1].xyz;
                vec3 axisZ = instanceMatrix[2].xyz;
                vec3 relativeCamera = cameraLocalPosition - instanceMatrix[3].xyz;
                vLocalCameraPosition = vec3(
                    dot(relativeCamera, axisX) / dot(axisX, axisX),
                    dot(relativeCamera, axisY) / dot(axisY, axisY),
                    dot(relativeCamera, axisZ) / dot(axisZ, axisZ)
                );
                vLocalPosition = position;
                float distanceToFog = length(relativeCamera);
                vFogDistance = distanceToFog;
                vFogDistanceFade = 1.0 - smoothstep(280.0, 330.0, distanceToFog);
                if (vFogDistanceFade <= 0.0) {
                    gl_Position = vec4(4.0, 4.0, 4.0, 1.0);
                    return;
                }
                gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 fogColor;
            uniform vec3 horizonFogColor;
            uniform int sampleCount;
            uniform float fineDetailStrength;
            uniform float microDetailStrength;
            varying vec3 vLocalPosition;
            varying vec3 vLocalCameraPosition;
            varying float vFogDistance;
            varying float vFogDistanceFade;
            void main() {
                vec3 rayDirection = normalize(vLocalPosition - vLocalCameraPosition);
                vec3 raySign = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0), rayDirection));
                vec3 inverseRayDirection = raySign / max(abs(rayDirection), vec3(0.0001));
                vec3 firstHit = (-1.0 - vLocalCameraPosition) * inverseRayDirection;
                vec3 lastHit = (1.0 - vLocalCameraPosition) * inverseRayDirection;
                vec3 nearHit = min(firstHit, lastHit);
                vec3 farHit = max(firstHit, lastHit);
                float rayStart = max(max(nearHit.x, nearHit.y), max(nearHit.z, 0.0));
                float rayEnd = min(min(farHit.x, farHit.y), farHit.z);
                if (rayEnd <= rayStart) discard;

                float stepLength = (rayEnd - rayStart) / float(sampleCount);
                float opticalDepth = 0.0;
                for (int i = 0; i < 24; i++) {
                    if (i >= sampleCount) break;
                    float distanceAlongRay = rayStart + (float(i) + 0.5) * stepLength;
                    vec3 samplePosition = vLocalCameraPosition + rayDirection * distanceAlongRay;
                    vec3 weightedPosition = samplePosition * vec3(0.85, 1.0, 0.75);
                    float density = exp(-dot(weightedPosition, weightedPosition) * 2.2);
                    float broadDetail = sin(samplePosition.x * 6.0 + samplePosition.z * 2.5)
                        * cos(samplePosition.y * 5.0 - samplePosition.z * 3.5);
                    float fineDetail = sin(samplePosition.x * 13.0 - samplePosition.y * 7.0)
                        * cos(samplePosition.z * 11.0 + samplePosition.y * 8.0);
                    float microDetail = sin(samplePosition.x * 23.0 + samplePosition.y * 17.0)
                        * cos(samplePosition.z * 19.0 - samplePosition.y * 21.0);
                    density *= 1.0 + broadDetail * 0.12 + fineDetail * fineDetailStrength
                        + microDetail * microDetailStrength;
                    opticalDepth += density * stepLength;
                }
                float opacity = (1.0 - exp(-opticalDepth * 8.0)) * vFogDistanceFade;
                if (opacity < 0.01) discard;
                float horizonBlend = smoothstep(100.0, 280.0, vFogDistance);
                float sideFogOpacity = opacity * mix(1.0, 0.45, horizonBlend);
                gl_FragColor = vec4(
                    mix(fogColor, horizonFogColor, horizonBlend),
                    sideFogOpacity
                );
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
            }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide
    });
    fogMaterials.push(fogMaterial);
    const fogVolumes = new THREE.InstancedMesh(
        new THREE.BoxGeometry(2, 2, 2),
        fogMaterial,
        fogCount
    );
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const scale = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < fogCount; i++) {
        const z = roadStartZ + (i + (random() - 0.5) * 0.4) * (roadEndZ - roadStartZ) / fogCount;
        const side = i % 2 === 0 ? -1 : 1;
        const lateralOffset = side * (49 + random() * 5);
        const point = roadPointAt(z, lateralOffset);
        const before = roadPointAt(z - 0.25, lateralOffset);
        const after = roadPointAt(z + 0.25, lateralOffset);
        const heading = Math.atan2(after.x - before.x, after.z - before.z);
        position.set(point.x, point.y + 2.5 + random() * 1.5, point.z);
        rotation.setFromAxisAngle(up, heading);
        scale.set(6 + random() * 3, 3.5 + random() * 1.5, 18 + random() * 12);
        matrix.compose(position, rotation, scale);
        fogVolumes.setMatrixAt(i, matrix);
    }
    fogVolumes.instanceMatrix.needsUpdate = true;
    const cameraLocalPosition = new THREE.Vector3();
    fogVolumes.onBeforeRender = (renderer, renderScene, camera) => {
        camera.getWorldPosition(cameraLocalPosition);
        group.worldToLocal(cameraLocalPosition);
        fogMaterial.uniforms.cameraLocalPosition.value.copy(cameraLocalPosition);
    };
    group.add(fogVolumes);
    roadsideFogVolumes.push(fogVolumes);
}
const roadTurnSpans = [];
let turnStart = null;
for (let i = 0; i < roadHeadings.length; i++) {
    const previous = i === 0 ? 0 : roadTurnHeadings[i - 1];
    const next = i === roadTurnHeadings.length - 1 ? 0 : roadTurnHeadings[i + 1];
    const isCurved = Math.abs(roadTurnHeadings[i] - previous) > 0.002
        || Math.abs(next - roadTurnHeadings[i]) > 0.002;
    if (isCurved && turnStart === null) turnStart = roadStartZ + i * 20;
    if (!isCurved && turnStart !== null) {
        roadTurnSpans.push([turnStart, roadStartZ + i * 20]);
        turnStart = null;
    }
}
if (turnStart !== null) roadTurnSpans.push([turnStart, roadEndZ]);
const roadStraightSpans = [];
let straightStart = roadStartZ;
for (const [turnStartZ, turnEndZ] of roadTurnSpans) {
    if (turnStartZ - straightStart >= 24) {
        roadStraightSpans.push([straightStart, turnStartZ]);
    }
    straightStart = turnEndZ;
}
if (roadEndZ - straightStart >= 24) {
    roadStraightSpans.push([straightStart, roadEndZ]);
}
// Sample the terrain-following path used to build the shared road ribbon meshes.
function sampleRoadRibbon(startZ, endZ, segments) {
    const samples = [];
    for (let i = 0; i <= segments; i++) {
        const z = THREE.MathUtils.lerp(startZ, endZ, i / segments);
        const center = roadCenterAtWrappedLocal(z);
        const before = roadCenterAtWrappedLocal(z - 0.1);
        const after = roadCenterAtWrappedLocal(z + 0.1);
        const slope = (after.x - before.x) / (after.z - before.z);
        samples.push({
            center,
            lateralX: 1 / Math.sqrt(1 + slope * slope),
            lateralZ: -slope / Math.sqrt(1 + slope * slope),
            groundHeight: hillHeightAt(center.x, center.z)
        });
    }
    return samples;
}
// Convert sampled road positions into pavement, shoulder, edge, and marking strips.
function roadRibbonGeometry(
    sampleSpans,
    lateralOffset,
    halfWidth,
    heightOffset,
    lateralSegments = 1
) {
    const positions = [];
    const indices = [];
    const verticesPerSample = lateralSegments + 1;
    for (const samples of sampleSpans) {
        const base = positions.length / 3;
        for (const sample of samples) {
            const { center, lateralX, lateralZ, groundHeight } = sample;
            for (let side = 0; side <= lateralSegments; side++) {
                const offset = lateralOffset - halfWidth
                    + 2 * halfWidth * side / lateralSegments;
                const x = center.x + lateralX * offset;
                const pointZ = center.z + lateralZ * offset;
                positions.push(
                    x,
                    center.y + hillHeightAt(x, pointZ) - groundHeight + heightOffset,
                    pointZ
                );
            }
        }
        for (let i = 0; i < samples.length - 1; i++) {
            for (let side = 0; side < lateralSegments; side++) {
                const a = base + i * verticesPerSample + side;
                indices.push(
                    a,
                    a + verticesPerSample,
                    a + 1,
                    a + 1,
                    a + verticesPerSample,
                    a + verticesPerSample + 1
                );
            }
        }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
}
const hillTerrainGeometry = new THREE.PlaneGeometry(360, 400, 120, 140);
const terrainPositions = hillTerrainGeometry.attributes.position;
for (let i = 0; i < terrainPositions.count; i++) {
    const x = terrainPositions.getX(i);
    const z = -terrainPositions.getY(i);
    terrainPositions.setZ(i, hillHeightAt(x, z));
}
terrainPositions.needsUpdate = true;
hillTerrainGeometry.computeVertexNormals();
const ground = new THREE.Mesh(
    hillTerrainGeometry,
    new THREE.MeshLambertMaterial({ color: 0x364b2e })
);
ground.rotation.x = -Math.PI / 2; roadGroup.add(ground);
const roadSurfaceOffset = 0.12;
const roadSurfaceLateralSegments = 2;
const roadStreamAheadAtNormalSpeed = 300;
const roadStreamAhead = 330;
const roadStreamMaxBehind = 240;
const roadStreamMaxFov = 90;
const roadStreamBaseFov = 45;
const roadDashStride = 3.5;
const roadDashLength = 1.7;
const roadDashSegments = 4;
const roadDashIndexCount = roadDashSegments * 6;
const roadStreamStart = roadStartZ - roadStreamAhead;
const roadStreamEnd = roadEndZ + roadStreamMaxBehind;
const roadStreamSegments = Math.ceil((roadStreamEnd - roadStreamStart) * 4 / 3);
// Arc-length mapping keeps dash size and spacing stable through curves and hills.
const roadArcSamples = [];
const roadArcSampleCount = roadSegmentCount * 40;
const roadLoopParameterLength = roadEndZ - roadStartZ;
let roadLoopArcLength = 0;
let previousArcPoint = roadCenterAtWrappedLocal(roadStartZ);
roadArcSamples.push({ z: roadStartZ, distance: 0 });
for (let i = 1; i <= roadArcSampleCount; i++) {
    const z = roadStartZ + roadLoopParameterLength * i / roadArcSampleCount;
    const point = roadCenterAtWrappedLocal(z);
    roadLoopArcLength += point.distanceTo(previousArcPoint);
    roadArcSamples.push({ z, distance: roadLoopArcLength });
    previousArcPoint = point;
}
function roadArcDistanceAtZ(z) {
    const loopIndex = Math.floor((z - roadStartZ) / roadLoopParameterLength);
    const wrappedZ = z - loopIndex * roadLoopParameterLength;
    let lower = 0;
    let upper = roadArcSamples.length - 1;
    while (lower + 1 < upper) {
        const middle = Math.floor((lower + upper) / 2);
        if (roadArcSamples[middle].z <= wrappedZ) lower = middle;
        else upper = middle;
    }
    const before = roadArcSamples[lower];
    const after = roadArcSamples[upper];
    const amount = (wrappedZ - before.z) / (after.z - before.z);
    return loopIndex * roadLoopArcLength
        + THREE.MathUtils.lerp(before.distance, after.distance, amount);
}
function roadZAtArcDistance(distance) {
    const loopIndex = Math.floor(distance / roadLoopArcLength);
    const wrappedDistance = distance - loopIndex * roadLoopArcLength;
    let lower = 0;
    let upper = roadArcSamples.length - 1;
    while (lower + 1 < upper) {
        const middle = Math.floor((lower + upper) / 2);
        if (roadArcSamples[middle].distance <= wrappedDistance) lower = middle;
        else upper = middle;
    }
    const before = roadArcSamples[lower];
    const after = roadArcSamples[upper];
    const amount = (wrappedDistance - before.distance) / (after.distance - before.distance);
    return loopIndex * roadLoopParameterLength + THREE.MathUtils.lerp(before.z, after.z, amount);
}
// Build one set of road-strip geometries shared by the two outdoor scenes.
function buildRoadStreamGeometries() {
    const roadSamples = [
        sampleRoadRibbon(roadStreamStart, roadStreamEnd, roadStreamSegments)
    ];
    const dashSpans = [];
    const firstDash = Math.floor(roadArcDistanceAtZ(roadStreamStart) / roadDashStride);
    const streamEndDistance = roadArcDistanceAtZ(roadStreamEnd);
    for (let i = firstDash; i * roadDashStride < streamEndDistance; i++) {
        const dashStartDistance = i * roadDashStride;
        dashSpans.push([
            roadZAtArcDistance(dashStartDistance),
            roadZAtArcDistance(dashStartDistance + roadDashLength)
        ]);
    }
    const dashSamples = dashSpans.map(([dashStart, dashEnd]) => (
        sampleRoadRibbon(dashStart, dashEnd, roadDashSegments)
    ));
    return {
        road: roadRibbonGeometry(
            roadSamples,
            0,
            6,
            roadSurfaceOffset,
            roadSurfaceLateralSegments
        ),
        shoulderLeft: roadRibbonGeometry(roadSamples, -6.4, 0.4, roadSurfaceOffset),
        shoulderRight: roadRibbonGeometry(roadSamples, 6.4, 0.4, roadSurfaceOffset),
        edgeLeft: roadRibbonGeometry(roadSamples, -5.4, 0.06, roadSurfaceOffset + 0.03),
        edgeRight: roadRibbonGeometry(roadSamples, 5.4, 0.06, roadSurfaceOffset + 0.03),
        markings: roadRibbonGeometry(dashSamples, 0, 0.06, roadSurfaceOffset + 0.015)
    };
}
let roadStreamGeometries = buildRoadStreamGeometries();
const roadStreamMeshes = [];
function addRoadStreamMesh(group, key, material) {
    const mesh = new THREE.Mesh(roadStreamGeometries[key], material);
    group.add(mesh);
    roadStreamMeshes.push({ mesh, key });
}
function addRoadStreamSet(group, roadMaterial, shoulderMaterial, edgeMaterial, markingMaterial) {
    addRoadStreamMesh(group, 'road', roadMaterial);
    addRoadStreamMesh(group, 'shoulderLeft', shoulderMaterial);
    addRoadStreamMesh(group, 'shoulderRight', shoulderMaterial);
    addRoadStreamMesh(group, 'edgeLeft', edgeMaterial);
    addRoadStreamMesh(group, 'edgeRight', edgeMaterial);
    addRoadStreamMesh(group, 'markings', markingMaterial);
}
const aheadScenerySourceZ = roadCenterAt(roadEndZ - roadStreamAhead).z - 70;
function createRoadsideSmileSigns() {
    const signs = [];
    const postGeometry = new THREE.CylinderGeometry(0.06, 0.075, 1.85, 8);
    const frameGeometry = new THREE.RingGeometry(0.62, 0.72, 32);
    const boardGeometry = new THREE.CircleGeometry(0.62, 32);
    const eyeGeometry = new THREE.CircleGeometry(0.065, 12);
    const smileShape = new THREE.Shape();
    smileShape.moveTo(-0.21, 0);
    smileShape.quadraticCurveTo(0, -0.24, 0.21, 0);
    smileShape.quadraticCurveTo(0, -0.17, -0.21, 0);
    const smileGeometry = new THREE.ShapeGeometry(smileShape);
    const postMaterial = new THREE.MeshLambertMaterial({ color: 0x7c858a });
    const frameMaterial = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    const boardMaterial = new THREE.MeshLambertMaterial({ color: 0x0757a6 });
    const featureMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
    });

    for (const [straightStart] of roadStraightSpans) {
        const z = straightStart + 8;
        const lateralOffset = 7.4;
        const point = roadPointAt(z, lateralOffset);
        const before = roadPointAt(z - 0.25, lateralOffset);
        const after = roadPointAt(z + 0.25, lateralOffset);
        const sign = new THREE.Group();
        sign.position.copy(point);
        sign.rotation.y = Math.atan2(after.x - before.x, after.z - before.z);

        const post = new THREE.Mesh(postGeometry, postMaterial);
        post.position.set(0, 0.925, -0.06);
        sign.add(post);

        const frame = new THREE.Mesh(frameGeometry, frameMaterial);
        frame.position.set(0, 2.35, 0);
        sign.add(frame);

        const board = new THREE.Mesh(boardGeometry, boardMaterial);
        board.position.set(0, 2.35, 0);
        sign.add(board);

        for (const eyeX of [-0.15, 0.15]) {
            const eye = new THREE.Mesh(eyeGeometry, featureMaterial);
            eye.position.set(eyeX, 2.46, 0);
            sign.add(eye);
        }

        const smile = new THREE.Mesh(smileGeometry, featureMaterial);
        smile.position.set(0, 2.23, 0);
        sign.add(smile);
        signs.push(sign);

        if (sign.position.z > aheadScenerySourceZ) {
            const copy = sign.clone(true);
            copy.position.sub(roadLoopDelta);
            signs.push(copy);
        }
    }
    return signs;
}
// Copy scenery past the loop seam, preserving lateral offsets and instance colors.
function addAheadSceneryCopies(group) {
    const streamedMeshes = new Set(roadStreamMeshes.map(({ mesh }) => mesh));
    const matrix = new THREE.Matrix4();
    for (const child of [...group.children]) {
        if (streamedMeshes.has(child)) continue;
        if (child.isInstancedMesh) {
            const sourceCount = child.count;
            const copySourceIndices = [];
            let copyCount = 0;
            for (let i = 0; i < sourceCount; i++) {
                child.getMatrixAt(i, matrix);
                if (matrix.elements[14] > aheadScenerySourceZ) {
                    copyCount++;
                    copySourceIndices.push(i);
                }
            }
            child.userData.aheadCopySourceIndices = copySourceIndices;
            if (copyCount === 0) continue;
            const totalCount = sourceCount + copyCount;
            const sourceMatrices = child.instanceMatrix;
            const sourceColors = child.instanceColor;
            const matrices = new Float32Array(totalCount * 16);
            matrices.set(sourceMatrices.array.subarray(0, sourceCount * 16));
            const colors = sourceColors ? new Float32Array(totalCount * 3) : null;
            if (colors) colors.set(sourceColors.array.subarray(0, sourceCount * 3));
            let copyIndex = sourceCount;
            for (const i of copySourceIndices) {
                child.getMatrixAt(i, matrix);
                matrix.elements[12] -= roadLoopDelta.x;
                matrix.elements[13] -= roadLoopDelta.y;
                matrix.elements[14] -= roadLoopDelta.z;
                matrix.toArray(matrices, copyIndex * 16);
                if (colors) {
                    colors.set(
                        sourceColors.array.subarray(i * 3, i * 3 + 3),
                        copyIndex * 3
                    );
                }
                copyIndex++;
            }
            child.instanceMatrix = new THREE.InstancedBufferAttribute(matrices, 16)
                .setUsage(sourceMatrices.usage);
            child.instanceMatrix.needsUpdate = true;
            if (colors) {
                child.instanceColor = new THREE.InstancedBufferAttribute(colors, 3)
                    .setUsage(sourceColors.usage);
                child.instanceColor.needsUpdate = true;
            }
            child.count = totalCount;
        } else if (child.isMesh && child.geometry === hillTerrainGeometry) {
            const copy = child.clone();
            copy.position.copy(child.position).sub(roadLoopDelta);
            copy.position.y -= 0.02;
            group.add(copy);
        }
    }
}
// Expand the rear draw distance at wide FOVs to keep panned views filled.
function updateRoadStream(sceneSpeedMultiplier = 1, cameraFov = roadStreamBaseFov) {
    const activeRoadStreamAhead = roadStreamAheadAtNormalSpeed
        + (sceneSpeedMultiplier - 1) * 10;
    const fovProgress = THREE.MathUtils.clamp(
        (cameraFov - roadStreamBaseFov) / (roadStreamMaxFov - roadStreamBaseFov),
        0,
        1
    );
    const activeRoadStreamBehind = Math.round(fovProgress * roadStreamMaxBehind);
    const start = Math.max(roadStreamStart, roadCameraZ - activeRoadStreamAhead);
    const end = Math.min(roadStreamEnd, roadCameraZ + activeRoadStreamBehind);
    const startSegment = Math.floor(
        (start - roadStreamStart) / (roadStreamEnd - roadStreamStart) * roadStreamSegments
    );
    const endSegment = Math.floor(
        (end - roadStreamStart) / (roadStreamEnd - roadStreamStart) * roadStreamSegments
    );
    const firstDash = Math.floor(roadArcDistanceAtZ(roadStreamStart) / roadDashStride);
    const startDistance = roadArcDistanceAtZ(start);
    const endDistance = roadArcDistanceAtZ(end);
    const firstVisibleDash = Math.max(
        firstDash,
        Math.ceil((startDistance - roadDashLength) / roadDashStride)
    );
    const lastVisibleDash = Math.ceil(endDistance / roadDashStride);
    const segmentCount = Math.max(0, endSegment - startSegment);
    roadStreamGeometries.road.setDrawRange(
        startSegment * roadSurfaceLateralSegments * 6,
        segmentCount * roadSurfaceLateralSegments * 6
    );
    const startIndex = startSegment * 6;
    const indexCount = segmentCount * 6;
    roadStreamGeometries.shoulderLeft.setDrawRange(startIndex, indexCount);
    roadStreamGeometries.shoulderRight.setDrawRange(startIndex, indexCount);
    roadStreamGeometries.edgeLeft.setDrawRange(startIndex, indexCount);
    roadStreamGeometries.edgeRight.setDrawRange(startIndex, indexCount);
    roadStreamGeometries.markings.setDrawRange(
        Math.max(0, firstVisibleDash - firstDash) * roadDashIndexCount,
        Math.max(0, lastVisibleDash - firstVisibleDash) * roadDashIndexCount
    );
}
const roadMarkingColor = 0xffdfc4;
addRoadStreamSet(
    roadGroup,
    new THREE.MeshLambertMaterial({ color: 0x55565a, side: THREE.DoubleSide }),
    new THREE.MeshLambertMaterial({ color: 0xb9ad82, side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({
        color: roadMarkingColor,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
    }),
    new THREE.MeshBasicMaterial({
        color: roadMarkingColor,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
    })
);
const fenceSpans = [];
const fenceRandom = seededRandom(4422);
// Choose separated fence runs within the road's curved sections.
for (const [turnStart, turnEnd] of roadTurnSpans) {
    for (let z = turnStart; z < turnEnd;) {
        const end = Math.min(z + 20 + fenceRandom() * 8, turnEnd);
        if (end - z >= 12) fenceSpans.push([z, end]);
        z = end + 8 + fenceRandom() * 12;
    }
}
const postGeometry = new THREE.BoxGeometry(0.12, 1.45, 0.12);
const railGeometry = new THREE.CylinderGeometry(0.045, 0.045, 1, 5);
// Build reusable fence post and rail instances from the selected road turns.
function createRoadsideFence(postMaterial, railMaterial) {
    const postMatrices = [];
    const railMatrices = [];
    const matrix = new THREE.Matrix4();
    const up = new THREE.Vector3(0, 1, 0);
    const direction = new THREE.Vector3();
    const identity = new THREE.Quaternion();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    for (const [start, end] of fenceSpans) {
        const stations = [];
        for (let z = start; z < end; z += 6.5) stations.push(z);
        stations.push(end);
        for (const side of [-1, 1]) {
            const points = stations.map(z => roadPointAt(z, side * 8.5));
            for (const point of points) {
                matrix.compose(
                    new THREE.Vector3(point.x, point.y + 0.72, point.z),
                    identity,
                    scale
                );
                postMatrices.push(matrix.clone());
            }
            for (let i = 0; i < points.length - 1; i++) {
                const from = points[i];
                const to = points[i + 1];
                direction.subVectors(to, from);
                const length = direction.length();
                quaternion.setFromUnitVectors(up, direction.normalize());
                for (const height of [0.55, 1.05]) {
                    matrix.compose(
                        new THREE.Vector3(
                            (from.x + to.x) / 2,
                            (from.y + to.y) / 2 + height,
                            (from.z + to.z) / 2
                        ),
                        quaternion,
                        new THREE.Vector3(1, length, 1)
                    );
                    railMatrices.push(matrix.clone());
                }
            }
        }
    }
    const posts = new THREE.InstancedMesh(postGeometry, postMaterial, postMatrices.length);
    const rails = new THREE.InstancedMesh(railGeometry, railMaterial, railMatrices.length);
    postMatrices.forEach((value, i) => posts.setMatrixAt(i, value));
    railMatrices.forEach((value, i) => rails.setMatrixAt(i, value));
    posts.instanceMatrix.needsUpdate = true;
    rails.instanceMatrix.needsUpdate = true;
    return [posts, rails];
}
return {
    roadGroup,
    get roadCameraZ() { return roadCameraZ; },
    set roadCameraZ(value) { roadCameraZ = value; },
    roadStartZ,
    roadEndZ,
    roadLoopDelta,
    roadTurnSpans,
    roadPointAt,
    roadCenterAt,
    roadCenterAtWrapped,
    roadCameraPoseAt,
    roadCameraDefaultPoseAt,
    constrainCameraToRoad,
    keepRoadCameraAboveGround,
    roadCameraMinPolarAngle,
    hillTerrainGeometry,
    ground,
    roadMarkingColor,
    roadStreamMeshes,
    addRoadStreamSet,
    fogMaterials,
    fogToneByScene,
    sceneBackgroundColors,
    createRoadsideSmileSigns,
    seededRandom,
    randomRoadZ,
    forestTreePosition,
    createRoadsideFence,
    aheadScenerySourceZ,
    addRoadsideFog,
    addAheadSceneryCopies,
    updateRoadStream,
    applyFogEnabledState
};
}
