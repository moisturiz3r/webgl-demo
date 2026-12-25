// Build Demo 3's room, hamster model, and speed-driven animations.
import { createSpruceFoliageGenerator } from '../shared/spruce-foliage.js';

export function createHamsterScene(
    THREE,
    scene,
    christmasStarGeometry,
    seededRandom,
    summerScene,
    snowDriftGeometry
) {
const hamsterGroup = new THREE.Group();
const detailMatrix = new THREE.Matrix4();
hamsterGroup.visible = false;
scene.add(hamsterGroup);

// Place a box-shaped room furnishing at its scene coordinates.
function addHamsterBox(width, height, depth, x, y, z, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    hamsterGroup.add(mesh);
    return mesh;
}

// Demo 3 room shell: generate the floor, walls, and window details.
const roomWallMaterial = new THREE.MeshLambertMaterial({ color: 0xf0dcbf });
const roomFloorMaterial = new THREE.MeshLambertMaterial({ color: 0x77482f });
const roomTrimMaterial = new THREE.MeshLambertMaterial({ color: 0xffe6bd });
const roomFloorTopY = 0;
const windowCenterY = 6.3;
const windowFrameWidth = 12.42;
const windowFrameHeight = 9.6;
const windowGlassWidth = 11.4;
const windowGlassHeight = windowFrameHeight - 1;
const windowCrossbarWidth = windowFrameWidth - 0.8;
const windowCrossbarHeight = windowFrameHeight - 0.8;
const windowOpeningWidth = windowFrameWidth;
const windowOpeningHeight = windowFrameHeight;
const windowOpeningBottomY = windowCenterY - windowOpeningHeight / 2;
const windowOpeningTopY = windowCenterY + windowOpeningHeight / 2;
const windowSillY = windowOpeningBottomY - 0.1;
const backWindowOriginalCenterX = -5.7;
const backWindowExtensionRight = 3;
const backWindowFrameWidth = windowFrameWidth + backWindowExtensionRight;
const backWindowGlassWidth = windowGlassWidth + backWindowExtensionRight;
const backWindowCrossbarWidth = backWindowFrameWidth - 0.8;
const backWindowOpeningWidth = backWindowFrameWidth;
const backWindowCenterX = backWindowOriginalCenterX + backWindowExtensionRight / 2;
const sideWindowCenterZ = -1.5;
const roomWallThickness = 0.35;
const backWallCenterZ = -8;
const sideWallCenterX = 14;
const backWindowFrameZ = backWallCenterZ + roomWallThickness / 2 + 0.08;
const sideWindowFrameX = sideWallCenterX - roomWallThickness / 2 - 0.08;
addHamsterBox(28, 0.3, 41.175, 0, roomFloorTopY - 0.15, 12.4125, roomFloorMaterial);
addHamsterBox(0.35, 16, 28, -14, 8, 5, roomWallMaterial);
addHamsterBox(
    28,
    windowOpeningBottomY,
    roomWallThickness,
    0,
    windowOpeningBottomY / 2,
    backWallCenterZ,
    roomWallMaterial
);
addHamsterBox(
    28,
    16 - windowOpeningTopY,
    roomWallThickness,
    0,
    (16 + windowOpeningTopY) / 2,
    backWallCenterZ,
    roomWallMaterial
);
const backWindowLeftX = backWindowCenterX - backWindowOpeningWidth / 2;
const backWindowRightX = backWindowCenterX + backWindowOpeningWidth / 2;
addHamsterBox(
    backWindowLeftX + 14,
    16,
    roomWallThickness,
    (-14 + backWindowLeftX) / 2,
    8,
    backWallCenterZ,
    roomWallMaterial
);
addHamsterBox(
    14 - backWindowRightX,
    16,
    roomWallThickness,
    (backWindowRightX + 14) / 2,
    8,
    backWallCenterZ,
    roomWallMaterial
);
addHamsterBox(
    roomWallThickness,
    windowOpeningBottomY,
    28,
    sideWallCenterX,
    windowOpeningBottomY / 2,
    5,
    roomWallMaterial
);
addHamsterBox(
    roomWallThickness,
    16 - windowOpeningTopY,
    28,
    sideWallCenterX,
    (16 + windowOpeningTopY) / 2,
    5,
    roomWallMaterial
);
const sideWindowLeftZ = sideWindowCenterZ - windowOpeningWidth / 2;
const sideWindowRightZ = sideWindowCenterZ + windowOpeningWidth / 2;
addHamsterBox(
    roomWallThickness,
    16,
    sideWindowLeftZ + 9,
    sideWallCenterX,
    8,
    (-9 + sideWindowLeftZ) / 2,
    roomWallMaterial
);
addHamsterBox(
    roomWallThickness,
    16,
    19 - sideWindowRightZ,
    sideWallCenterX,
    8,
    (sideWindowRightZ + 19) / 2,
    roomWallMaterial
);
addHamsterBox(28, 0.35, 28, 0, 16, 5.5, roomWallMaterial);

const windowGlassMaterial = new THREE.MeshLambertMaterial({
    color: 0x8bc7e8,
    emissive: 0x16344d,
    transparent: true,
    opacity: 0.24,
    depthWrite: false
});
const windowFrameMaterial = new THREE.MeshLambertMaterial({ color: 0xc4996a });
addHamsterBox(
    0.42, windowFrameHeight, 0.16,
    backWindowCenterX - (backWindowFrameWidth / 2 - 0.21),
    windowCenterY,
    backWindowFrameZ,
    roomTrimMaterial
);
addHamsterBox(
    0.42, windowFrameHeight, 0.16,
    backWindowCenterX + (backWindowFrameWidth / 2 - 0.21),
    windowCenterY,
    backWindowFrameZ,
    roomTrimMaterial
);
addHamsterBox(
    backWindowFrameWidth,
    0.42,
    0.16,
    backWindowCenterX,
    windowCenterY - (windowFrameHeight / 2 - 0.2),
    backWindowFrameZ,
    roomTrimMaterial
);
addHamsterBox(
    backWindowFrameWidth,
    0.42,
    0.16,
    backWindowCenterX,
    windowCenterY + (windowFrameHeight / 2 - 0.2),
    backWindowFrameZ,
    roomTrimMaterial
);
addHamsterBox(
    backWindowGlassWidth, windowGlassHeight, 0.08,
    backWindowCenterX, windowCenterY, backWindowFrameZ - 0.07, windowGlassMaterial
);
for (const paneX of [backWindowCenterX - 1.9, backWindowCenterX + 1.9]) {
    addHamsterBox(
        0.12,
        windowCrossbarHeight,
        0.1,
        paneX,
        windowCenterY,
        backWindowFrameZ + 0.03,
        windowFrameMaterial
    );
}
addHamsterBox(
    backWindowCrossbarWidth, 0.14, 0.1,
    backWindowCenterX, windowCenterY, backWindowFrameZ + 0.03, windowFrameMaterial
);
addHamsterBox(
    backWindowOpeningWidth,
    0.22,
    0.34,
    backWindowCenterX,
    windowSillY,
    backWindowFrameZ + 0.09,
    roomTrimMaterial
);
addHamsterBox(
    0.16, windowFrameHeight, 0.42,
    sideWindowFrameX, windowCenterY, sideWindowCenterZ - 6, roomTrimMaterial
);
addHamsterBox(
    0.16, windowFrameHeight, 0.42,
    sideWindowFrameX, windowCenterY, sideWindowCenterZ + 6, roomTrimMaterial
);
addHamsterBox(
    0.16,
    0.42,
    windowFrameWidth,
    sideWindowFrameX,
    windowCenterY - (windowFrameHeight / 2 - 0.2),
    sideWindowCenterZ,
    roomTrimMaterial
);
addHamsterBox(
    0.16,
    0.42,
    windowFrameWidth,
    sideWindowFrameX,
    windowCenterY + (windowFrameHeight / 2 - 0.2),
    sideWindowCenterZ,
    roomTrimMaterial
);
addHamsterBox(
    0.08, windowGlassHeight, windowGlassWidth,
    sideWindowFrameX + 0.11, windowCenterY, sideWindowCenterZ, windowGlassMaterial
);
for (const paneZ of [sideWindowCenterZ - 1.9, sideWindowCenterZ + 1.9]) {
    addHamsterBox(
        0.1,
        windowCrossbarHeight,
        0.12,
        sideWindowFrameX - 0.03,
        windowCenterY,
        paneZ,
        windowFrameMaterial
    );
}
addHamsterBox(
    0.1,
    0.14,
    windowCrossbarWidth,
    sideWindowFrameX - 0.03,
    windowCenterY,
    sideWindowCenterZ,
    windowFrameMaterial
);
addHamsterBox(
    0.34,
    0.22,
    windowOpeningWidth,
    sideWindowFrameX - 0.09,
    windowSillY,
    sideWindowCenterZ,
    roomTrimMaterial
);

const backForestLight = new THREE.PointLight(0xfff1dc, 300, 320, 2);
backForestLight.position.set(backWindowCenterX, 22, backWallCenterZ - 6);
hamsterGroup.add(backForestLight);
const sideForestLight = new THREE.PointLight(0xfff1dc, 300, 320, 2);
sideForestLight.position.set(sideWallCenterX + 6, 22, sideWindowCenterZ);
hamsterGroup.add(sideForestLight);

// Demo 3 exterior view: reuse shared spruce and cloud assets beyond both windows.
const outsideGroundMaterial = new THREE.MeshLambertMaterial({ color: 0xe8eef6 });
addHamsterBox(245, 0.3, 174, 62.5, roomFloorTopY - 0.15, -103, outsideGroundMaterial);
addHamsterBox(
    175.825,
    0.3,
    126,
    102.0875,
    roomFloorTopY - 0.15,
    47,
    outsideGroundMaterial
);
const outsideCloudRandom = seededRandom(1417);
const outsideCloudCount = 360;
const outsideCloudsPerShape = Math.ceil(outsideCloudCount / summerScene.clouds.length);
const outsideClouds = summerScene.clouds.map(sourceCloud => (
    new THREE.InstancedMesh(sourceCloud.geometry, sourceCloud.material, outsideCloudsPerShape)
));
const outsideCloudZones = [
    { minX: -30, maxX: 15, minZ: -23, maxZ: -19 },
    { minX: 25, maxX: 29, minZ: -10, maxZ: 7 },
    { minX: -45, maxX: 45, minZ: -105, maxZ: -24 },
    { minX: 26, maxX: 130, minZ: -50, maxZ: 100 }
];
const outsideCloudUp = new THREE.Vector3(0, 1, 0);
const outsideCloudQuaternion = new THREE.Quaternion();
const outsideCloudMatrix = new THREE.Matrix4();
for (let i = 0; i < outsideCloudCount; i++) {
    const zoneIndex = i < 18 ? i % 2 : 2 + i % 2;
    const zone = outsideCloudZones[zoneIndex];
    const x = zone.minX + outsideCloudRandom() * (zone.maxX - zone.minX);
    const z = zone.minZ + outsideCloudRandom() * (zone.maxZ - zone.minZ);
    const y = i < 18 && zoneIndex === 1
        ? 11.2 + outsideCloudRandom() * 1.4
        : i < 18
            ? 14.5 + outsideCloudRandom() * 1.6
            : 15 + outsideCloudRandom() * 5;
    const scale = (0.35 + outsideCloudRandom() * 0.3) * 3;
    const cloudShape = i % outsideClouds.length;
    const cloudIndex = Math.floor(i / outsideClouds.length);
    outsideCloudQuaternion.setFromAxisAngle(outsideCloudUp, outsideCloudRandom() * Math.PI * 2);
    outsideCloudMatrix.compose(
        new THREE.Vector3(x, y, z),
        outsideCloudQuaternion,
        new THREE.Vector3(
            scale * (1.35 + outsideCloudRandom() * 1.1),
            scale * (0.55 + outsideCloudRandom() * 0.8),
            scale * (0.75 + outsideCloudRandom() * 1.05)
        )
    );
    outsideClouds[cloudShape].setMatrixAt(cloudIndex, outsideCloudMatrix);
}
outsideClouds.forEach(cloud => {
    cloud.instanceMatrix.needsUpdate = true;
    hamsterGroup.add(cloud);
});
const outsideTreeRandom = seededRandom(4317);
const outsideTreePositions = [];
const outsideTreeFootprints = [];
function addOutsideTreeZone(zone, count) {
    for (let i = 0; i < count; i++) {
        let placedTree = null;
        for (let attempt = 0; attempt < 5000 && !placedTree; attempt++) {
            const scale = 2.5 + outsideTreeRandom() * 0.1;
            const x = zone.minX + outsideTreeRandom() * (zone.maxX - zone.minX);
            const z = zone.minZ + outsideTreeRandom() * (zone.maxZ - zone.minZ);
            const radius =
                1.15 * 1.35 * 1.03 * scale + Math.SQRT2 * 0.04 * scale + 0.25;
            const overlaps = outsideTreeFootprints.some(footprint => {
                const dx = x - footprint.x;
                const dz = z - footprint.z;
                const minDistance = radius + footprint.radius;
                return dx * dx + dz * dz < minDistance * minDistance;
            });
            if (!overlaps) {
                placedTree = { x, z, scale };
                outsideTreePositions.push(placedTree);
                outsideTreeFootprints.push({ x, z, radius });
            }
        }
        if (!placedTree) {
            throw new Error(`Unable to place exterior tree ${i + 1} in ${zone.name}`);
        }
    }
}
addOutsideTreeZone({ name: 'back forest', minX: -45, maxX: 45, minZ: -115, maxZ: -30 }, 55);
addOutsideTreeZone({ name: 'back horizon', minX: -45, maxX: 45, minZ: -180, maxZ: -115 }, 35);
addOutsideTreeZone({ name: 'window gap', minX: 45, maxX: 95, minZ: -30, maxZ: -15 }, 10);
addOutsideTreeZone({ name: 'bridge middle', minX: 60, maxX: 120, minZ: -95, maxZ: -30 }, 20);
addOutsideTreeZone({ name: 'bridge horizon', minX: 95, maxX: 175, minZ: -165, maxZ: -90 }, 30);
addOutsideTreeZone({ name: 'side forest', minX: 45, maxX: 125, minZ: -8, maxZ: 100 }, 65);
addOutsideTreeZone({ name: 'side horizon', minX: 125, maxX: 180, minZ: -8, maxZ: 100 }, 30);
const outsideTreeTierHeights = [1.55, 2.45, 3.25];
const outsideTreeTierWidths = [1.35, 1.05, 0.78];
const outsideTreeCrownColors = [0x34652d, 0x3c7132, 0x2e5e29];
const outsideTreeTrunks = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6),
    new THREE.MeshLambertMaterial({ color: 0x7a4d31 }),
    outsideTreePositions.length
);
const outsideTreeCrowns = new THREE.InstancedMesh(
    new THREE.ConeGeometry(1.15, 2, 7),
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    outsideTreePositions.length * outsideTreeTierHeights.length
);
const outsideTreeTierQuaternion = new THREE.Quaternion();
const outsideTreeTierScale = new THREE.Vector3();
const generateOutsideSpruce = createSpruceFoliageGenerator(
    THREE,
    outsideTreeTierHeights,
    outsideTreeTierWidths,
    outsideTreeTierQuaternion,
    outsideTreeTierScale
);
const outsideTreeMatrix = new THREE.Matrix4();
const outsideTreeIdentity = new THREE.Quaternion();
const outsideTreeShadeRandom = seededRandom(8021);
for (let i = 0; i < outsideTreePositions.length; i++) {
    const point = outsideTreePositions[i];
    outsideTreeMatrix.compose(
        new THREE.Vector3(point.x, roomFloorTopY + 0.9 * point.scale, point.z),
        outsideTreeIdentity,
        new THREE.Vector3(point.scale, point.scale, point.scale)
    );
    outsideTreeTrunks.setMatrixAt(i, outsideTreeMatrix);
    const shade = 0.92 + outsideTreeShadeRandom() * 0.16;
    generateOutsideSpruce(
        outsideTreeCrowns,
        outsideTreeMatrix,
        i * outsideTreeTierHeights.length,
        new THREE.Vector3(point.x, roomFloorTopY, point.z),
        point.scale,
        outsideTreeRandom,
        outsideTreeTierHeights.length,
        (tier, crownIndex) => {
            outsideTreeCrowns.setColorAt(
                crownIndex,
                new THREE.Color(outsideTreeCrownColors[tier]).multiplyScalar(shade)
            );
        }
    );
}
outsideTreeTrunks.instanceMatrix.needsUpdate = true;
outsideTreeCrowns.instanceMatrix.needsUpdate = true;
if (outsideTreeCrowns.instanceColor) outsideTreeCrowns.instanceColor.needsUpdate = true;
hamsterGroup.add(outsideTreeTrunks, outsideTreeCrowns);

const outsidePlantRandom = seededRandom(9941);
const outsidePlantZones = [
    { minX: -14, maxX: 8, minZ: -28, maxZ: -17 },
    { minX: -45, maxX: 45, minZ: -180, maxZ: -30 },
    { minX: 18, maxX: 45, minZ: -15, maxZ: 12 },
    { minX: 45, maxX: 95, minZ: -30, maxZ: -15 },
    { minX: 60, maxX: 120, minZ: -95, maxZ: -30 },
    { minX: 95, maxX: 175, minZ: -165, maxZ: -90 },
    { minX: 45, maxX: 180, minZ: -8, maxZ: 100 }
];
const outsidePlantFootprints = [];
function placeOutsidePlant(radius, assetName) {
    for (let attempt = 0; attempt < 5000; attempt++) {
        const zone = outsidePlantZones[Math.floor(outsidePlantRandom() * outsidePlantZones.length)];
        const x = zone.minX + outsidePlantRandom() * (zone.maxX - zone.minX);
        const z = zone.minZ + outsidePlantRandom() * (zone.maxZ - zone.minZ);
        const overlapsTree = outsideTreeFootprints.some(footprint => {
            const dx = x - footprint.x;
            const dz = z - footprint.z;
            const minDistance = radius + footprint.radius;
            return dx * dx + dz * dz < minDistance * minDistance;
        });
        if (overlapsTree) continue;
        const overlapsPlant = outsidePlantFootprints.some(footprint => {
            const dx = x - footprint.x;
            const dz = z - footprint.z;
            const minDistance = radius + footprint.radius;
            return dx * dx + dz * dz < minDistance * minDistance;
        });
        if (overlapsPlant) continue;
        outsidePlantFootprints.push({ x, z, radius });
        return { x, y: roomFloorTopY, z };
    }
    throw new Error(`Unable to place exterior ${assetName} without overlap`);
}

const outsideBushCount = 100;
const outsideBushes = new THREE.InstancedMesh(
    summerScene.bushes.geometry,
    summerScene.bushes.material,
    outsideBushCount * summerScene.bushLobesPerBush
);
const outsideBushQuaternion = new THREE.Quaternion();
const outsideBushBaseScale = new THREE.Vector3();
const outsideBushLobeScale = new THREE.Vector3();
const outsideBushPosition = new THREE.Vector3();
const outsideBushUp = new THREE.Vector3(0, 1, 0);
const outsideBushColor = new THREE.Color();
const outsideBushMatrix = new THREE.Matrix4();
for (let i = 0; i < outsideBushCount; i++) {
    const height = 0.3 + outsidePlantRandom() * 0.12;
    outsideBushBaseScale.set(
        0.62 + outsidePlantRandom() * 0.12,
        height,
        0.62 + outsidePlantRandom() * 0.12
    );
    const bushRadius = Math.max(outsideBushBaseScale.x, outsideBushBaseScale.z) * 1.5 + 0.15;
    const point = placeOutsidePlant(bushRadius, 'bush');
    outsideBushQuaternion.setFromAxisAngle(outsideBushUp, outsidePlantRandom() * Math.PI);
    for (let lobe = 0; lobe < summerScene.bushLobesPerBush; lobe++) {
        const lobeFactor = summerScene.bushLobeFactors[lobe];
        outsideBushLobeScale.set(
            outsideBushBaseScale.x * lobeFactor,
            height * (lobe === 0 ? 1 : 0.82),
            outsideBushBaseScale.z * lobeFactor
        );
        outsideBushPosition.set(
            summerScene.bushLobeOffsets[lobe].x * outsideBushBaseScale.x,
            0,
            summerScene.bushLobeOffsets[lobe].z * outsideBushBaseScale.z
        ).applyQuaternion(outsideBushQuaternion);
        const lobeIndex = i * summerScene.bushLobesPerBush + lobe;
        outsideBushMatrix.compose(
            new THREE.Vector3(
                point.x + outsideBushPosition.x,
                point.y + outsideBushLobeScale.y * 0.78,
                point.z + outsideBushPosition.z
            ),
            outsideBushQuaternion,
            outsideBushLobeScale
        );
        outsideBushes.setMatrixAt(lobeIndex, outsideBushMatrix);
        summerScene.bushes.getColorAt(
            Math.floor(outsidePlantRandom() * summerScene.bushes.count),
            outsideBushColor
        );
        outsideBushes.setColorAt(
            lobeIndex,
            outsideBushColor.clone().multiplyScalar(0.9 + outsidePlantRandom() * 0.25)
        );
    }
}
outsideBushes.instanceMatrix.needsUpdate = true;
if (outsideBushes.instanceColor) outsideBushes.instanceColor.needsUpdate = true;
hamsterGroup.add(outsideBushes);

const outsideSnowClumpRandom = seededRandom(4421);
const outsideSnowClumpZones = [
    { minX: -60, maxX: 185, minZ: -190, maxZ: -16 },
    { minX: 14.175, maxX: 190, minZ: -16, maxZ: 110 }
];
const outsideSnowClumpFootprints = [];
function placeOutsideSnowClump(radius, assetName) {
    for (let attempt = 0; attempt < 5000; attempt++) {
        const zone = outsideSnowClumpZones[Math.floor(
            outsideSnowClumpRandom() * outsideSnowClumpZones.length
        )];
        const x = zone.minX + outsideSnowClumpRandom() * (zone.maxX - zone.minX);
        const z = zone.minZ + outsideSnowClumpRandom() * (zone.maxZ - zone.minZ);
        const overlapsTree = outsideTreeFootprints.some(footprint => {
            const dx = x - footprint.x;
            const dz = z - footprint.z;
            const minDistance = radius + footprint.radius;
            return dx * dx + dz * dz < minDistance * minDistance;
        });
        if (overlapsTree) continue;
        const overlapsBush = outsidePlantFootprints.some(footprint => {
            const dx = x - footprint.x;
            const dz = z - footprint.z;
            const minDistance = radius + footprint.radius;
            return dx * dx + dz * dz < minDistance * minDistance;
        });
        if (overlapsBush) continue;
        const overlapsSnow = outsideSnowClumpFootprints.some(footprint => {
            const dx = x - footprint.x;
            const dz = z - footprint.z;
            const minDistance = radius + footprint.radius;
            return dx * dx + dz * dz < minDistance * minDistance;
        });
        if (overlapsSnow) continue;
        outsideSnowClumpFootprints.push({ x, z, radius });
        return { x, y: roomFloorTopY, z };
    }
    throw new Error(`Unable to place exterior ${assetName} without overlap`);
}

const outsideSnowBankCount = 300;
const outsideSnowBanks = new THREE.InstancedMesh(
    snowDriftGeometry,
    new THREE.MeshLambertMaterial({ color: 0xf5f8fc }),
    outsideSnowBankCount
);
const outsideSnowPatchCount = 220;
const outsideSnowPatches = new THREE.InstancedMesh(
    snowDriftGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    outsideSnowPatchCount
);
const outsideSnowPatchColors = [0xe3edf7, 0xf2f6fb, 0xffffff];
const outsideSnowUp = new THREE.Vector3(0, 1, 0);
const outsideSnowMatrix = new THREE.Matrix4();
for (let i = 0; i < outsideSnowBankCount; i++) {
    const width = 1 + outsideSnowClumpRandom() * 0.9;
    const height = 0.32 + outsideSnowClumpRandom() * 0.32;
    const length = 1.7 + outsideSnowClumpRandom() * 2.2;
    const radius = Math.hypot(width, length) * 0.75 + 0.15;
    const point = placeOutsideSnowClump(radius, 'snowbank');
    const rotation = new THREE.Quaternion().setFromAxisAngle(
        outsideSnowUp,
        outsideSnowClumpRandom() * Math.PI
    );
    outsideSnowMatrix.compose(
        new THREE.Vector3(point.x, point.y + height * 0.22, point.z),
        rotation,
        new THREE.Vector3(width, height, length)
    );
    outsideSnowBanks.setMatrixAt(i, outsideSnowMatrix);
}
outsideSnowBanks.instanceMatrix.needsUpdate = true;
hamsterGroup.add(outsideSnowBanks);
for (let i = 0; i < outsideSnowPatchCount; i++) {
    const patchScale = new THREE.Vector3(
        0.8 + outsideSnowClumpRandom() * 1.8,
        0.12 + outsideSnowClumpRandom() * 0.08,
        0.5 + outsideSnowClumpRandom() * 1.2
    );
    const radius = Math.hypot(patchScale.x, patchScale.z) * 0.75 + 0.15;
    const point = placeOutsideSnowClump(radius, 'snow patch');
    const rotation = new THREE.Quaternion().setFromAxisAngle(
        outsideSnowUp,
        outsideSnowClumpRandom() * Math.PI
    );
    outsideSnowMatrix.compose(
        new THREE.Vector3(point.x, point.y + patchScale.y * 0.5, point.z),
        rotation,
        patchScale
    );
    outsideSnowPatches.setMatrixAt(i, outsideSnowMatrix);
    outsideSnowPatches.setColorAt(
        i,
        new THREE.Color(outsideSnowPatchColors[i % outsideSnowPatchColors.length])
    );
}
outsideSnowPatches.instanceMatrix.needsUpdate = true;
if (outsideSnowPatches.instanceColor) outsideSnowPatches.instanceColor.needsUpdate = true;
hamsterGroup.add(outsideSnowPatches);

const outsideSnowflakeCapacity = 2400;
const outsideSnowflakeRandom = seededRandom(9371);
const outsideSnowPositions = new Float32Array(outsideSnowflakeCapacity * 3);
const outsideSnowGroundHeights = new Float32Array(outsideSnowflakeCapacity);
const outsideSnowBaseX = new Float32Array(outsideSnowflakeCapacity);
const outsideSnowBaseZ = new Float32Array(outsideSnowflakeCapacity);
const outsideSnowWindPhases = new Float32Array(outsideSnowflakeCapacity);
const outsideSnowFallSpeeds = new Float32Array(outsideSnowflakeCapacity);
const outsideSnowZones = [
    { minX: -55, maxX: 55, minZ: -189.5, maxZ: -17 },
    { minX: 18, maxX: 189.5, minZ: -15.5, maxZ: 109.5 }
];
for (let i = 0; i < outsideSnowflakeCapacity; i++) {
    const zone = outsideSnowZones[i % outsideSnowZones.length];
    const pointX = zone.minX + outsideSnowflakeRandom() * (zone.maxX - zone.minX);
    const pointZ = zone.minZ + outsideSnowflakeRandom() * (zone.maxZ - zone.minZ);
    const index = i * 3;
    outsideSnowBaseX[i] = pointX;
    outsideSnowBaseZ[i] = pointZ;
    outsideSnowGroundHeights[i] = roomFloorTopY;
    outsideSnowPositions[index] = pointX;
    outsideSnowPositions[index + 1] = roomFloorTopY + 4 + outsideSnowflakeRandom() * 16;
    outsideSnowPositions[index + 2] = pointZ;
    outsideSnowWindPhases[i] = outsideSnowflakeRandom() * Math.PI * 2;
    outsideSnowFallSpeeds[i] = 1.2 + outsideSnowflakeRandom() * 1.8;
}
const outsideSnowGeometry = new THREE.BufferGeometry();
outsideSnowGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(outsideSnowPositions, 3).setUsage(THREE.DynamicDrawUsage)
);
const outsideSnowfall = new THREE.Points(
    outsideSnowGeometry,
    new THREE.PointsMaterial({
        color: 0xe9f3ff,
        size: 0.16,
        transparent: true,
        opacity: 0.9,
        depthWrite: false
    })
);
outsideSnowfall.frustumCulled = false;
hamsterGroup.add(outsideSnowfall);
let activeOutsideSnowflakeCount = 1400;
outsideSnowGeometry.setDrawRange(0, activeOutsideSnowflakeCount);
function setOutsideSnowflakeCount(count) {
    activeOutsideSnowflakeCount = count;
    outsideSnowGeometry.setDrawRange(0, activeOutsideSnowflakeCount);
}
function updateHamsterSnowfall(delta, time) {
    for (let i = 0; i < activeOutsideSnowflakeCount; i++) {
        const index = i * 3;
        let y = outsideSnowPositions[index + 1] - outsideSnowFallSpeeds[i] * delta;
        if (y < outsideSnowGroundHeights[i] + 0.5) {
            y = outsideSnowGroundHeights[i] + 5 + outsideSnowflakeRandom() * 15;
        }
        const drift = time * 0.55 + outsideSnowWindPhases[i];
        outsideSnowPositions[index] = outsideSnowBaseX[i] + Math.sin(drift) * 0.45;
        outsideSnowPositions[index + 1] = y;
        outsideSnowPositions[index + 2] = outsideSnowBaseZ[i] + Math.cos(drift * 0.8) * 0.3;
    }
    outsideSnowGeometry.attributes.position.needsUpdate = true;
}

// Demo 3 desk: place a small table and warm lamp in the back-right corner.
const deskTableX = 12.1;
const deskTableZ = -6.5;
const deskTableTopY = 1.45;
const deskTableMaterial = new THREE.MeshLambertMaterial({ color: 0x573a28 });
const deskTableTopMaterial = new THREE.MeshLambertMaterial({ color: 0x805638 });
const deskLampMetalMaterial = new THREE.MeshLambertMaterial({ color: 0x76502e });
const deskLampBaseMaterial = new THREE.MeshLambertMaterial({ color: 0x080808 });
addHamsterBox(2.0, 0.14, 1.4, deskTableX, deskTableTopY, deskTableZ, deskTableTopMaterial);
for (const xOffset of [-0.84, 0.84]) {
    for (const zOffset of [-0.54, 0.54]) {
        addHamsterBox(
            0.12,
            1.38,
            0.12,
            deskTableX + xOffset,
            0.69,
            deskTableZ + zOffset,
            deskTableMaterial
        );
    }
}
addHamsterBox(1.75, 0.2, 0.1, deskTableX, 1.25, deskTableZ - 0.55, deskTableMaterial);
addHamsterBox(1.75, 0.2, 0.1, deskTableX, 1.25, deskTableZ + 0.55, deskTableMaterial);
const deskLampBulbMaterial = new THREE.MeshBasicMaterial({
    color: 0xffe2a1,
    toneMapped: false
});
function addDeskBulbStand(x, z, surfaceY, lightIntensity = 14) {
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 0.1, 12),
        deskLampBaseMaterial
    );
    base.position.set(x, surfaceY + 0.04, z);
    hamsterGroup.add(base);

    addHamsterBox(0.07, 0.34, 0.07, x, surfaceY + 0.26, z, deskLampMetalMaterial);
    const socket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.075, 0.14, 8),
        deskLampMetalMaterial
    );
    socket.position.set(x, surfaceY + 0.48, z);
    hamsterGroup.add(socket);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), deskLampBulbMaterial);
    bulb.position.set(x, surfaceY + 0.64, z);
    hamsterGroup.add(bulb);

    const light = new THREE.PointLight(0xffbd70, lightIntensity, 18, 2);
    light.position.copy(bulb.position);
    hamsterGroup.add(light);
}
addDeskBulbStand(deskTableX, deskTableZ, deskTableTopY + 0.07);
addDeskBulbStand(-2.25, 3.6, 1.89, 22);
const hamsterCameraFillLight = new THREE.PointLight(0xc9dcff, 60, 30, 2);
hamsterCameraFillLight.position.set(0, 9, 11);
hamsterGroup.add(hamsterCameraFillLight);

// Demo 3 television stand: assemble the console, drawers, frame, and supporting legs.
const tvConsoleX = -5.7;
const tvConsoleZ = -4.5;
const tvConsoleTopY = 1.89;
const tvConsoleLift = tvConsoleTopY - 0.955;
const tvConsoleLegHeight = 0.4;
const tvConsoleBodyHeight = tvConsoleTopY - 0.14 - tvConsoleLegHeight;
const tvConsoleBodyScale = tvConsoleBodyHeight / 0.65;
const tvConsoleBodyCenterY = tvConsoleLegHeight + tvConsoleBodyHeight / 2;
const tvDrawerHeight = 0.2 * tvConsoleBodyScale;
const tvDrawerRows = [0.31, 0.54].map(
    y => tvConsoleLegHeight + (y - 0.165) * tvConsoleBodyScale + 0.08
);
const tvConsoleMaterial = new THREE.MeshLambertMaterial({ color: 0x9ca3a9 });
const tvConsoleTopMaterial = new THREE.MeshLambertMaterial({ color: 0xc2c8cd });
const tvDrawerMaterial = new THREE.MeshLambertMaterial({ color: 0x858d93 });
const tvHandleMaterial = new THREE.MeshLambertMaterial({ color: 0x303940 });
const tvHandlePlateMaterial = new THREE.MeshLambertMaterial({ color: 0xb2b8bd });
const tvFrameMaterial = new THREE.MeshLambertMaterial({ color: 0x707a83 });
const tvStandMaterial = new THREE.MeshLambertMaterial({ color: 0x687179 });
const tvOffScreenMaterial = new THREE.MeshBasicMaterial({ color: 0x05070a });
const tvHandlePostGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.09, 8);
const tvHandleGripGeometry = new THREE.CylinderGeometry(0.035, 0.035, 0.28, 10);
function addTvDrawerPuller(x, y) {
    addHamsterBox(0.32, 0.13, 0.035, x, y, tvConsoleZ + 0.89, tvHandlePlateMaterial);
    for (const xOffset of [-0.1, 0.1]) {
        const post = new THREE.Mesh(tvHandlePostGeometry, tvHandleMaterial);
        post.position.set(x + xOffset, y, tvConsoleZ + 0.93);
        post.rotation.x = Math.PI / 2;
        hamsterGroup.add(post);
    }
    const grip = new THREE.Mesh(tvHandleGripGeometry, tvHandleMaterial);
    grip.position.set(x, y, tvConsoleZ + 0.97);
    grip.rotation.z = Math.PI / 2;
    hamsterGroup.add(grip);
}
addHamsterBox(
    6.8,
    tvConsoleBodyHeight,
    1.64,
    tvConsoleX,
    tvConsoleBodyCenterY,
    tvConsoleZ,
    tvConsoleMaterial
);
addHamsterBox(7.0, 0.14, 2.2, tvConsoleX, 0.885 + tvConsoleLift, tvConsoleZ, tvConsoleTopMaterial);
for (const x of [tvConsoleX - 2.85, tvConsoleX + 2.85]) {
    for (const z of [tvConsoleZ - 0.68, tvConsoleZ + 0.68]) {
        addHamsterBox(0.18, tvConsoleLegHeight, 0.18, x, tvConsoleLegHeight / 2, z, tvStandMaterial);
    }
}
for (const x of [tvConsoleX - 1.95, tvConsoleX, tvConsoleX + 1.95]) {
    for (const y of tvDrawerRows) {
        addHamsterBox(1.85, tvDrawerHeight, 0.06, x, y, tvConsoleZ + 0.84, tvDrawerMaterial);
        addTvDrawerPuller(x, y);
    }
}
const tvFrameCenterY = 3.7 + tvConsoleLift;
const tvFrameZ = tvConsoleZ - 0.15;
addHamsterBox(6.7, 3.9, 0.18, tvConsoleX, tvFrameCenterY, tvFrameZ, tvFrameMaterial);
addHamsterBox(6.24, 3.4, 0.04, tvConsoleX, tvFrameCenterY, tvConsoleZ - 0.03, tvOffScreenMaterial);
const tvStandBottomY = 1.025 + tvConsoleLift;
const tvStandTopY = tvFrameCenterY - 1.95;
const tvStandColumnHeight = tvStandTopY - tvStandBottomY;
addHamsterBox(3.2, 0.07, 1.5, tvConsoleX, 0.99 + tvConsoleLift, tvFrameZ, tvStandMaterial);
for (const x of [tvConsoleX - 1.25, tvConsoleX + 1.25]) {
    addHamsterBox(
        0.32,
        tvStandColumnHeight,
        0.34,
        x,
        (tvStandTopY + tvStandBottomY) / 2,
        tvFrameZ - 0.12,
        tvStandMaterial
    );
}

// Demo 3 room tree: build four cone tiers, a detailed star, and surface-following ornaments.
const roomTreeX = 5.2;
const roomTreeZ = -5.9;
const roomTreeScale = 1.3;
const roomTreeTrunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16 * roomTreeScale, 0.24 * roomTreeScale, 1.2 * roomTreeScale, 8),
    new THREE.MeshLambertMaterial({ color: 0x70442d })
);
roomTreeTrunk.position.set(roomTreeX, 0.6 * roomTreeScale, roomTreeZ);
hamsterGroup.add(roomTreeTrunk);
const roomTreeTiers = [
    { y: 1.55, height: 2.2, radius: 1.25, color: 0x237449 },
    { y: 2.2, height: 2.0, radius: 1.0, color: 0x1d6841 },
    { y: 2.85, height: 1.8, radius: 0.76, color: 0x2d8452 },
    { y: 3.45, height: 1.5, radius: 0.54, color: 0x258b55 }
];
for (const tier of roomTreeTiers) {
    const treeTier = new THREE.Mesh(
        new THREE.ConeGeometry(tier.radius * roomTreeScale, tier.height * roomTreeScale, 8),
        new THREE.MeshLambertMaterial({ color: tier.color })
    );
    treeTier.position.set(roomTreeX, tier.y * roomTreeScale, roomTreeZ);
    hamsterGroup.add(treeTier);
}
const roomTreeStarGroup = new THREE.Group();
roomTreeStarGroup.position.set(roomTreeX, 4.3 * roomTreeScale, roomTreeZ + 0.1 * roomTreeScale);
roomTreeStarGroup.scale.setScalar(0.34 * roomTreeScale);
const roomTreeStarHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.035, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe8a3 })
);
roomTreeStarHalo.position.z = -0.12;
roomTreeStarGroup.add(roomTreeStarHalo);
const roomTreeStar = new THREE.Mesh(
    christmasStarGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffd34d, emissive: 0x805000 })
);
roomTreeStarGroup.add(roomTreeStar);
const roomTreeStarInset = new THREE.Mesh(
    christmasStarGeometry,
    new THREE.MeshLambertMaterial({ color: 0xfff0a8, emissive: 0x765300 })
);
roomTreeStarInset.scale.setScalar(0.56);
roomTreeStarInset.position.z = 0.1;
roomTreeStarGroup.add(roomTreeStarInset);
const roomTreeStarCenter = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xfff8cf, toneMapped: false })
);
roomTreeStarCenter.position.z = 0.19;
roomTreeStarGroup.add(roomTreeStarCenter);
const roomTreeStarTipGemGeometry = new THREE.SphereGeometry(0.07, 8, 6);
const roomTreeStarTipGemMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    toneMapped: false
});
for (let point = 0; point < 5; point++) {
    const angle = -Math.PI / 2 + point * Math.PI * 2 / 5;
    const tipGem = new THREE.Mesh(roomTreeStarTipGemGeometry, roomTreeStarTipGemMaterial);
    tipGem.position.set(Math.cos(angle) * 0.84, Math.sin(angle) * 0.84, 0.11);
    roomTreeStarGroup.add(tipGem);
}
hamsterGroup.add(roomTreeStarGroup);
const roomTreeOrnamentPalette = [
    { color: 0xd93f4b, emissive: 0x30090c },
    { color: 0xffd34d, emissive: 0x302000 },
    { color: 0x5bc3df, emissive: 0x09212a }
];
for (let i = 0; i < 15; i++) {
    const angle = i * 2.4;
    const ornamentY = (1.05 + (i % 5) * 0.5) * roomTreeScale;
    let surfaceRadius = 0;
    for (const tier of roomTreeTiers) {
        const tierCenterY = tier.y * roomTreeScale;
        const halfHeight = tier.height * roomTreeScale / 2;
        const relativeY = ornamentY - tierCenterY;
        if (Math.abs(relativeY) > halfHeight) continue;
        const taper = 0.5 - relativeY / (2 * halfHeight);
        surfaceRadius = Math.max(
            surfaceRadius,
            tier.radius * roomTreeScale * taper
        );
    }
    const ornamentRadius = 0.13;
    const radius = Math.max(0.03, surfaceRadius + ornamentRadius * 0.4);
    const ornamentStyle = roomTreeOrnamentPalette[i % roomTreeOrnamentPalette.length];
    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(ornamentRadius, 7, 6),
        new THREE.MeshLambertMaterial({
            color: ornamentStyle.color,
            emissive: ornamentStyle.emissive
        })
    );
    ornament.position.set(
        roomTreeX + Math.cos(angle) * radius,
        ornamentY,
        roomTreeZ + Math.sin(angle) * radius
    );
    hamsterGroup.add(ornament);
    const ornamentLight = new THREE.PointLight(ornamentStyle.color, 1.8, 3.2, 2);
    ornamentLight.position.copy(ornament.position);
    hamsterGroup.add(ornamentLight);
}
// Demo 3 presents: reject placements that overlap room obstacles or other gifts.
const roomPresentCount = 182;
const roomPresentPalette = [0xd92f45, 0x16865a, 0x7650b5, 0xe9a528];
const roomPresentGeometry = new THREE.BoxGeometry(1, 1, 1);
const roomPresentBoxes = new THREE.InstancedMesh(
    roomPresentGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    roomPresentCount
);
const roomPresentLids = new THREE.InstancedMesh(
    roomPresentGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    roomPresentCount
);
const roomPresentRibbonX = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.16, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
    roomPresentCount
);
const roomPresentRibbonZ = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 0.16),
    new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
    roomPresentCount
);
const roomPresentBows = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.16, 6, 5),
    new THREE.MeshLambertMaterial({ color: 0xffe6a0 }),
    roomPresentCount
);
const roomPresentRandom = seededRandom(27519);
const roomPresentFootprints = [];
const roomPresentObstacles = [
    { x: 0, z: 1.6, halfWidth: 2.95, halfDepth: 2.55 },
    { x: tvConsoleX, z: tvConsoleZ, halfWidth: 4.2, halfDepth: 1.2 },
    { x: deskTableX, z: deskTableZ, halfWidth: 1.05, halfDepth: 0.75 },
    { x: roomTreeX, z: roomTreeZ, halfWidth: 1.9, halfDepth: 1.9 }
];
function overlapsRoomPresentObstacle(point, radius, obstacle) {
    const dx = Math.max(Math.abs(point.x - obstacle.x) - obstacle.halfWidth, 0);
    const dz = Math.max(Math.abs(point.z - obstacle.z) - obstacle.halfDepth, 0);
    return dx * dx + dz * dz < (radius + 0.08) ** 2;
}
for (let i = 0; i < roomPresentCount; i++) {
    let point = null;
    let size = 0;
    let radius = 0;
    for (let attempt = 0; attempt < 1200 && point === null; attempt++) {
        const candidateSize = i < 20
            ? 0.4 + roomPresentRandom() * 0.45
            : 0.28 + roomPresentRandom() * 0.32;
        const candidateRadius = candidateSize * 0.82;
        let candidate;
        if (i >= 56) {
            const leftSide = i < 91 || (i >= 126 && i < 154);
            candidate = new THREE.Vector3(
                leftSide
                    ? -3.8 - roomPresentRandom() * 9
                    : 3.8 + roomPresentRandom() * 9,
                0,
                -7.72 + roomPresentRandom() * 20.52
            );
        } else {
            const angle = roomPresentRandom() * Math.PI * 2;
            const treeDistance = i < 20
                ? 2.5 + roomPresentRandom() * 1.8
                : 4.2 + roomPresentRandom() * 4;
            candidate = new THREE.Vector3(
                roomTreeX + Math.cos(angle) * treeDistance,
                0,
                roomTreeZ + Math.sin(angle) * treeDistance
            );
        }
        if (Math.abs(candidate.x) + candidateRadius > 13.6) continue;
        if (candidate.z - candidateRadius < -7.72 || candidate.z + candidateRadius > 12.8) continue;
        if (roomPresentObstacles.some(obstacle => (
            overlapsRoomPresentObstacle(candidate, candidateRadius, obstacle)
        ))) continue;
        if (roomPresentFootprints.some(present => {
            const dx = candidate.x - present.x;
            const dz = candidate.z - present.z;
            const clearance = candidateRadius + present.radius + 0.12;
            return dx * dx + dz * dz < clearance * clearance;
        })) continue;
        point = candidate;
        size = candidateSize;
        radius = candidateRadius;
        roomPresentFootprints.push({ x: point.x, z: point.z, radius });
    }
    if (point === null) throw new Error('Unable to place a room present without overlap');
    const height = size * 0.76;
    const rotation = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        (roomPresentRandom() - 0.5) * 0.5
    );
    detailMatrix.compose(
        new THREE.Vector3(point.x, height / 2, point.z),
        rotation,
        new THREE.Vector3(size, height, size)
    );
    roomPresentBoxes.setMatrixAt(i, detailMatrix);
    const color = new THREE.Color(roomPresentPalette[i % roomPresentPalette.length]);
    roomPresentBoxes.setColorAt(i, color);
    detailMatrix.compose(
        new THREE.Vector3(point.x, height + size * 0.1, point.z),
        rotation,
        new THREE.Vector3(size * 1.12, size * 0.2, size * 1.12)
    );
    roomPresentLids.setMatrixAt(i, detailMatrix);
    roomPresentLids.setColorAt(i, color.clone().multiplyScalar(1.18));
    const ribbonHeight = height + size * 0.2;
    const ribbonExtra = size * 0.01;
    const ribbonCenterY = ribbonHeight / 2 + ribbonExtra / 2;
    detailMatrix.compose(
        new THREE.Vector3(point.x, ribbonCenterY, point.z),
        rotation,
        new THREE.Vector3(size, ribbonHeight + ribbonExtra, size * 1.14)
    );
    roomPresentRibbonX.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(point.x, ribbonCenterY, point.z),
        rotation,
        new THREE.Vector3(size * 1.14, ribbonHeight + ribbonExtra, size)
    );
    roomPresentRibbonZ.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(point.x, height + size * 0.22, point.z),
        rotation,
        new THREE.Vector3(size, size, size)
    );
    roomPresentBows.setMatrixAt(i, detailMatrix);
}
[
    roomPresentBoxes,
    roomPresentLids,
    roomPresentRibbonX,
    roomPresentRibbonZ,
    roomPresentBows
].forEach(mesh => {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
});
hamsterGroup.add(
    roomPresentBoxes,
    roomPresentLids,
    roomPresentRibbonX,
    roomPresentRibbonZ,
    roomPresentBows
);

// Demo 3 table: assemble the tabletop, apron, and legs.
const tableTopY = 1.65;
const tableMaterial = new THREE.MeshLambertMaterial({ color: 0x633922 });
const tableSideMaterial = new THREE.MeshLambertMaterial({ color: 0x54301e });
const tableLegMaterial = tableMaterial;
addHamsterBox(5.8, 0.35, 5.0, 0, tableTopY, 1.6, tableMaterial);
addHamsterBox(5.85, 0.08, 5.05, 0, tableTopY + 0.2, 1.6, tableMaterial);
addHamsterBox(4.35, 0.25, 0.32, 0, 1.36, 3.82, tableSideMaterial);
for (const x of [-2.35, 2.35]) {
    for (const z of [-0.35, 3.55]) {
        addHamsterBox(0.32, 1.55, 0.32, x, 0.82, z, tableLegMaterial);
    }
}

// Demo 3 wheel: create the running surface, rims, spokes, and support structure.
const hamsterWheelCenterY = 3.55;
const hamsterWheelCenterZ = 0.88;
const hamsterWheelRadius = 1.55;
const hamsterWheelDepth = 1.7;
const wheelStandZ = hamsterWheelCenterZ - hamsterWheelDepth / 2 - 0.22;
const wheelStandMaterial = new THREE.MeshLambertMaterial({ color: 0x39434c });
const wheelStandBaseY = tableTopY + 0.31;
addHamsterBox(1.9, 0.14, 0.28, 0, wheelStandBaseY, wheelStandZ, wheelStandMaterial);
addHamsterBox(0.46, 0.22, 0.28, 0, hamsterWheelCenterY, wheelStandZ, wheelStandMaterial);
const wheelSupportGeometry = new THREE.CylinderGeometry(0.1, 0.13, 1, 8);
const wheelSupportUp = new THREE.Vector3(0, 1, 0);
for (const baseX of [-0.95, 0.95]) {
    addHamsterBox(
        0.24,
        0.12,
        hamsterWheelDepth + 0.55,
        baseX,
        wheelStandBaseY,
        hamsterWheelCenterZ,
        wheelStandMaterial
    );
    const base = new THREE.Vector3(baseX, wheelStandBaseY, wheelStandZ);
    const top = new THREE.Vector3(baseX * 0.16, hamsterWheelCenterY, wheelStandZ);
    const supportDirection = new THREE.Vector3().subVectors(top, base);
    const support = new THREE.Mesh(wheelSupportGeometry, wheelStandMaterial);
    support.position.copy(base).add(top).multiplyScalar(0.5);
    support.quaternion.setFromUnitVectors(wheelSupportUp, supportDirection.clone().normalize());
    support.scale.y = supportDirection.length();
    hamsterGroup.add(support);
}
const hamsterWheelSpin = new THREE.Group();
hamsterWheelSpin.position.set(0, hamsterWheelCenterY, hamsterWheelCenterZ);
hamsterGroup.add(hamsterWheelSpin);
const hamsterWheelMaterial = new THREE.MeshLambertMaterial({
    color: 0x9aa4ad,
    side: THREE.DoubleSide
});
const hamsterWheelBack = new THREE.Mesh(
    new THREE.TorusGeometry(hamsterWheelRadius, 0.1, 10, 36),
    hamsterWheelMaterial
);
hamsterWheelBack.position.z = -hamsterWheelDepth / 2;
hamsterWheelSpin.add(hamsterWheelBack);
const hamsterWheelRim = new THREE.Mesh(
    new THREE.TorusGeometry(hamsterWheelRadius, 0.1, 10, 36),
    hamsterWheelMaterial
);
hamsterWheelRim.position.z = hamsterWheelDepth / 2;
hamsterWheelSpin.add(hamsterWheelRim);
const wheelRunningSurface = new THREE.Mesh(
    new THREE.CylinderGeometry(
        hamsterWheelRadius - 0.04,
        hamsterWheelRadius - 0.04,
        hamsterWheelDepth - 0.08,
        48,
        1,
        true
    ),
    hamsterWheelMaterial
);
wheelRunningSurface.rotation.x = Math.PI / 2;
hamsterWheelSpin.add(wheelRunningSurface);
const hamsterWheelSpokes = new THREE.Group();
hamsterWheelSpokes.position.z = -hamsterWheelDepth / 2 + 0.08;
const spokeGeometry = new THREE.BoxGeometry(0.055, hamsterWheelRadius * 2 - 0.1, 0.055);
for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Mesh(spokeGeometry, hamsterWheelMaterial);
    spoke.rotation.z = i * Math.PI / 4;
    hamsterWheelSpokes.add(spoke);
}
hamsterWheelSpin.add(hamsterWheelSpokes);

// Demo 3 hamster model: assemble the body, face, ears, and speed-dependent expression parts.
const hamsterBodyMotion = new THREE.Group();
hamsterBodyMotion.position.set(0, hamsterWheelCenterY - 0.8, hamsterWheelCenterZ + 0.18);
hamsterGroup.add(hamsterBodyMotion);
const hamsterFur = new THREE.MeshLambertMaterial({ color: 0xb97b43 });
const hamsterCream = new THREE.MeshLambertMaterial({ color: 0xf3dfbd });
const hamsterPink = new THREE.MeshLambertMaterial({ color: 0xe88991 });
const hamsterEyeMaterial = new THREE.MeshBasicMaterial({ color: 0x17131a });
const hamsterBody = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), hamsterFur);
hamsterBody.scale.set(0.7, 0.47, 0.43);
hamsterBodyMotion.add(hamsterBody);
const hamsterBelly = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), hamsterCream);
hamsterBelly.position.set(0, -0.28, 0.12);
hamsterBelly.scale.set(0.43, 0.25, 0.21);
hamsterBodyMotion.add(hamsterBelly);
const hamsterHead = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), hamsterFur);
hamsterHead.position.set(0.36, 0.27, 0.05);
hamsterHead.scale.set(0.43, 0.4, 0.38);
hamsterBodyMotion.add(hamsterHead);
const hamsterMuzzle = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), hamsterCream);
hamsterMuzzle.position.set(0.48, 0.22, 0.34);
hamsterMuzzle.scale.set(0.28, 0.2, 0.16);
hamsterBodyMotion.add(hamsterMuzzle);
const hamsterNose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), hamsterPink);
hamsterNose.position.set(0.53, 0.29, 0.48);
hamsterBodyMotion.add(hamsterNose);
const hamsterSmileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.41, 0.18, 0.47),
    new THREE.Vector3(0.52, 0.1, 0.5),
    new THREE.Vector3(0.63, 0.18, 0.47)
]);
const hamsterMouthMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
const hamsterSmileMouth = new THREE.Mesh(
    new THREE.TubeGeometry(hamsterSmileCurve, 8, 0.015, 5, false),
    hamsterMouthMaterial
);
const hamsterNeutralCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.45, 0.14, 0.48),
    new THREE.Vector3(0.52, 0.14, 0.5),
    new THREE.Vector3(0.59, 0.14, 0.48)
]);
const hamsterNeutralMouth = new THREE.Mesh(
    new THREE.TubeGeometry(hamsterNeutralCurve, 8, 0.015, 5, false),
    hamsterMouthMaterial
);
const hamsterSadCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.45, 0.12, 0.48),
    new THREE.Vector3(0.52, 0.2, 0.5),
    new THREE.Vector3(0.59, 0.12, 0.48)
]);
const hamsterSadMouth = new THREE.Mesh(
    new THREE.TubeGeometry(hamsterSadCurve, 8, 0.015, 5, false),
    hamsterMouthMaterial
);
hamsterNeutralMouth.visible = false;
hamsterSadMouth.visible = false;
hamsterBodyMotion.add(hamsterSmileMouth, hamsterNeutralMouth, hamsterSadMouth);
for (const x of [0.16, 0.52]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), hamsterFur);
    ear.position.set(x, 0.61, 0.04);
    ear.scale.set(0.72, 1, 0.5);
    hamsterBodyMotion.add(ear);
    const innerEar = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), hamsterPink);
    innerEar.position.set(x, 0.63, 0.11);
    innerEar.scale.set(0.75, 1, 0.4);
    hamsterBodyMotion.add(innerEar);
}
const hamsterEyePositions = [[0.39, 0.44, 0.41], [0.58, 0.44, 0.35]];
const hamsterRoundEyes = [];
for (const [x, y, z] of hamsterEyePositions) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), hamsterEyeMaterial);
    eye.position.set(x, y, z);
    hamsterBodyMotion.add(eye);
    hamsterRoundEyes.push(eye);
}
const hamsterXEyes = new THREE.Group();
const hamsterXEyeMaterial = new THREE.MeshBasicMaterial({ color: 0x17131a });
const hamsterXEyeBarGeometry = new THREE.BoxGeometry(0.12, 0.022, 0.018);
for (const [x, y, z] of hamsterEyePositions) {
    for (const angle of [-Math.PI / 4, Math.PI / 4]) {
        const bar = new THREE.Mesh(hamsterXEyeBarGeometry, hamsterXEyeMaterial);
        bar.position.set(x, y, z + 0.02);
        bar.rotation.z = angle;
        hamsterXEyes.add(bar);
    }
}
hamsterXEyes.visible = false;
hamsterBodyMotion.add(hamsterXEyes);
// Demo 3 sweat effect: generate a randomized droplet pool and animate its count and motion.
const hamsterSweatMaterial = new THREE.MeshBasicMaterial({ color: 0x39bdf2 });
const hamsterSweatGeometry = new THREE.SphereGeometry(0.055, 8, 6);
const hamsterSweatAnimations = [];
const hamsterSweatEyeClearanceY = 0.57;
const hamsterSweatCountRanges = new Map([
    [2, [2, 5]],
    [4, [4, 11]]
]);
function addHamsterSweatDrops(count) {
    const group = new THREE.Group();
    for (let i = 0; i < count; i++) {
        const drop = new THREE.Mesh(hamsterSweatGeometry, hamsterSweatMaterial);
        const origin = new THREE.Vector3(
            0.16 + Math.random() * 0.42,
            0.59 + Math.random() * 0.02,
            0.28 + Math.random() * 0.12
        );
        const fallDistance = origin.y - hamsterSweatEyeClearanceY + 0.04;
        const fadeOutEnd = (origin.y - hamsterSweatEyeClearanceY) / fallDistance;
        drop.position.copy(origin);
        drop.scale.set(0.58, 1.08, 0.52);
        drop.visible = false;
        group.add(drop);
        hamsterSweatAnimations.push({
            drop,
            origin,
            baseScale: drop.scale.clone(),
            phase: Math.random(),
            duration: 2.8 + Math.random() * 1.4,
            fallDistance,
            fadeOutStart: Math.max(0.18, fadeOutEnd - 0.2),
            fadeOutEnd,
            swayAmount: 0.008 + Math.random() * 0.02,
            state: 'inactive',
            transitionStart: 0
        });
    }
    hamsterBodyMotion.add(group);
    return group;
}
const hamsterSweatGroup = addHamsterSweatDrops(11);
let hamsterSweatPopulationSpeed = 0;
let hamsterSweatNextPopulationChange = 0;
function randomHamsterSweatCount(speed) {
    const [minimum, maximum] = hamsterSweatCountRanges.get(speed);
    return minimum + Math.floor(Math.random() * (maximum - minimum + 1));
}
function setHamsterSweatPopulation(count, animationTime, initialize = false) {
    if (initialize) {
        hamsterSweatAnimations.forEach(animation => {
            animation.state = 'inactive';
            animation.drop.visible = false;
        });
        const available = [...hamsterSweatAnimations];
        for (let i = 0; i < count; i++) {
            const index = Math.floor(Math.random() * available.length);
            const [animation] = available.splice(index, 1);
            animation.state = 'active';
            animation.drop.visible = true;
        }
        return;
    }

    const active = hamsterSweatAnimations.filter(animation => animation.state === 'active');
    while (active.length > count) {
        const index = Math.floor(Math.random() * active.length);
        const [animation] = active.splice(index, 1);
        animation.state = 'exiting';
        animation.transitionStart = animationTime;
    }
    const inactive = hamsterSweatAnimations.filter(animation => animation.state === 'inactive');
    while (active.length < count) {
        const index = Math.floor(Math.random() * inactive.length);
        const [animation] = inactive.splice(index, 1);
        animation.state = 'entering';
        animation.transitionStart = animationTime;
        active.push(animation);
    }
}
function updateHamsterSweat(time, speed) {
    const countRange = hamsterSweatCountRanges.get(speed);
    if (countRange === undefined) {
        hamsterSweatGroup.visible = false;
        hamsterSweatPopulationSpeed = 0;
        hamsterSweatAnimations.forEach(animation => {
            animation.state = 'inactive';
            animation.drop.visible = false;
        });
        return;
    }

    hamsterSweatGroup.visible = true;
    const animationTime = time * Math.sqrt(speed);
    if (hamsterSweatPopulationSpeed !== speed) {
        hamsterSweatPopulationSpeed = speed;
        setHamsterSweatPopulation(randomHamsterSweatCount(speed), animationTime, true);
        hamsterSweatNextPopulationChange = animationTime + 1.5 + Math.random() * 2.5;
    } else if (animationTime >= hamsterSweatNextPopulationChange) {
        setHamsterSweatPopulation(randomHamsterSweatCount(speed), animationTime);
        hamsterSweatNextPopulationChange = animationTime + 1.5 + Math.random() * 2.5;
    }

    for (const animation of hamsterSweatAnimations) {
        const {
            drop,
            origin,
            baseScale,
            phase,
            duration,
            fallDistance,
            fadeOutStart,
            fadeOutEnd,
            swayAmount,
            state
        } = animation;
        if (state === 'inactive') continue;

        const progress = (animationTime / duration + phase) % 1;
        const fadeIn = THREE.MathUtils.smoothstep(progress, 0, 0.18);
        const fadeOut = 1 - THREE.MathUtils.smoothstep(progress, fadeOutStart, fadeOutEnd);
        const travelProgress = Math.min(progress, fadeOutEnd);
        let populationFade = 1;
        if (state === 'entering' || state === 'exiting') {
            const transition = THREE.MathUtils.smoothstep(
                (animationTime - animation.transitionStart) / 0.22,
                0,
                1
            );
            populationFade = state === 'entering' ? transition : 1 - transition;
            if (transition >= 1) {
                animation.state = state === 'entering' ? 'active' : 'inactive';
                if (animation.state === 'inactive') {
                    drop.visible = false;
                    continue;
                }
            }
        }
        const size = Math.min(fadeIn, fadeOut) * populationFade;
        const sway = Math.sin(animationTime * 2.4 + phase * Math.PI * 2) * swayAmount;
        const pulse = 1 + Math.sin(animationTime * 3 + phase * Math.PI * 2) * 0.08;
        drop.visible = true;
        drop.position.set(origin.x + sway, origin.y - travelProgress * fallDistance, origin.z);
        drop.scale.set(
            baseScale.x * pulse * size,
            baseScale.y * (1 + travelProgress * 0.18) * size,
            baseScale.z * pulse * size
        );
    }
}
let hamsterNextBlinkAt = 0;
let hamsterBlinkUntil = 0;
let hamsterBlinkInterval = 0;
let hamsterPreviousBlinkInterval = 0;
function nextHamsterBlinkInterval() {
    const maximumInterval = hamsterPreviousBlinkInterval > 7 ? 8 : 12;
    return 0.75 + Math.random() * (maximumInterval - 0.75);
}
function scheduleHamsterBlink(initial = false) {
    hamsterBlinkUntil = 0;
    hamsterBlinkInterval = initial
        ? 2 + Math.random() * 2
        : nextHamsterBlinkInterval();
    hamsterNextBlinkAt = performance.now() + hamsterBlinkInterval * 1000;
    hamsterRoundEyes.forEach(eye => {
        eye.scale.y = 1;
    });
}
function updateHamsterBlink(timestamp, speed) {
    if (speed !== 1 && speed !== 2) return;
    if (timestamp >= hamsterNextBlinkAt) {
        hamsterBlinkUntil = timestamp + 150;
        hamsterPreviousBlinkInterval = hamsterBlinkInterval;
        hamsterBlinkInterval = nextHamsterBlinkInterval();
        hamsterNextBlinkAt = timestamp + hamsterBlinkInterval * 1000;
    }
    const eyeScaleY = timestamp < hamsterBlinkUntil ? 0.08 : 1;
    hamsterRoundEyes.forEach(eye => {
        eye.scale.y = eyeScaleY;
    });
}
function setHamsterExpression(speed) {
    hamsterSmileMouth.visible = speed === 1;
    hamsterNeutralMouth.visible = speed === 2;
    hamsterSadMouth.visible = speed === 4;
    hamsterRoundEyes.forEach(eye => {
        eye.visible = speed !== 4;
    });
    hamsterXEyes.visible = speed === 4;
    hamsterSweatGroup.visible = speed === 2 || speed === 4;
    if (speed === 1 || speed === 2) scheduleHamsterBlink();
    else {
        hamsterBlinkUntil = 0;
        hamsterRoundEyes.forEach(eye => {
            eye.scale.y = 1;
        });
    }
}
const hamsterRunLegs = [];
for (const x of [-0.3, 0.3]) {
    for (const z of [-0.14, 0.14]) {
        const leg = new THREE.Group();
        leg.position.set(x, -0.26, z);
        const shin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.11, 0.3, 7),
            hamsterFur
        );
        shin.position.y = -0.14;
        leg.add(shin);
        const paw = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), hamsterCream);
        paw.position.set(0.02, -0.29, 0.06);
        paw.scale.set(1.15, 0.65, 1);
        leg.add(paw);
        hamsterBodyMotion.add(leg);
        hamsterRunLegs.push(leg);
    }
}
const hamsterTail = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), hamsterFur);
hamsterTail.position.set(-0.68, 0.03, -0.12);
hamsterTail.scale.set(1, 0.8, 0.8);
hamsterBodyMotion.add(hamsterTail);
function updateHamsterRun(time, speed) {
    hamsterWheelSpin.rotation.z = -time * 2.4 * speed;
    hamsterBodyMotion.position.y = hamsterWheelCenterY - 0.8 + Math.abs(Math.sin(time * 12)) * 0.035;
    hamsterRunLegs.forEach((leg, index) => {
        leg.rotation.z = Math.sin(time * 14 * speed + (index % 2) * Math.PI) * 0.55;
    });
}
return {
    group: hamsterGroup,
    roomPresentBoxes,
    roomPresentLids,
    roomPresentRibbonX,
    roomPresentRibbonZ,
    roomPresentBows,
    setExpression: setHamsterExpression,
    scheduleBlink: scheduleHamsterBlink,
    updateBlink: updateHamsterBlink,
    updateSweat: updateHamsterSweat,
    updateRun: updateHamsterRun,
    setSnowflakeCount: setOutsideSnowflakeCount,
    updateSnowfall: updateHamsterSnowfall
};
}
