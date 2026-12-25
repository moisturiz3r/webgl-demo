// Generate Demo 2's winter road, forest, decorations, and animated snowfall.
export function createChristmasRoad(THREE, scene, road, summer) {
    const {
        seededRandom, randomRoadZ, roadPointAt, roadCenterAt, roadStartZ, roadEndZ,
        roadLoopDelta, forestTreePosition, aheadScenerySourceZ, hillTerrainGeometry,
        roadMarkingColor, fogToneByScene, sceneBackgroundColors, addRoadsideFog,
        addAheadSceneryCopies, addRoadStreamSet, createRoadsideFence,
        createRoadsideSmileSigns
    } = road;
    const {
        trunkGeometry, crownGeometry, crownTierHeights, spruceTierQuaternion,
        spruceTierScale, generateSpruceFoliage
    } = summer;
    const detailMatrix = new THREE.Matrix4();
    const detailQuaternion = new THREE.Quaternion();
// Reuse the summer trunk and crown geometries for Demo 2's spruces.
const pineTrunkGeometry = trunkGeometry;
const pineGeometry = crownGeometry;
const snowDriftGeometry = new THREE.DodecahedronGeometry(0.75, 1);
const snowmanBodyGeometry = new THREE.SphereGeometry(0.55, 8, 6);
const snowmanHeadGeometry = new THREE.SphereGeometry(0.37, 8, 6);
const snowmanNoseGeometry = new THREE.ConeGeometry(0.1, 0.38, 5);
const snowmanEyeGeometry = new THREE.SphereGeometry(0.055, 5, 4);
const snowmanScarfGeometry = new THREE.CylinderGeometry(0.48, 0.53, 0.16, 8);
// Demo 2 snow generator: build broken-up snowbanks, ground patches, and roadside snowmen.
function addSnowDetails(group, seed) {
    const random = seededRandom(seed);
    const matrix = new THREE.Matrix4();
    const identity = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const forward = new THREE.Vector3(0, 0, 1);
    const direction = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const randomRotation = new THREE.Quaternion();
    const bankStationCount = 150;
    const bankCount = bankStationCount * 2;
    const snowBanks = new THREE.InstancedMesh(
        snowDriftGeometry,
        new THREE.MeshLambertMaterial({ color: 0xf5f8fc }),
        bankCount
    );
    let bankIndex = 0;
    const bankSpacing = (roadEndZ - roadStartZ) / bankStationCount;
    let hasSnow = true;
    let sectionStationsRemaining = 22 + Math.floor(random() * 23);
    for (let i = 0; i < bankStationCount; i++) {
        if (sectionStationsRemaining === 0) {
            hasSnow = !hasSnow;
            sectionStationsRemaining = hasSnow
                ? 22 + Math.floor(random() * 23)
                : 12 + Math.floor(random() * 10);
        }
        sectionStationsRemaining--;
        if (!hasSnow) continue;
        for (const side of [-1, 1]) {
            const z = roadStartZ + (i + random()) * bankSpacing;
            const before = roadCenterAt(z - 0.2);
            const after = roadCenterAt(z + 0.2);
            direction.set(after.x - before.x, 0, after.z - before.z).normalize();
            rotation.setFromUnitVectors(forward, direction);
            rotation.multiply(randomRotation.setFromAxisAngle(up, (random() - 0.5) * 0.8));
            const width = 1.0 + random() * 0.9;
            const height = 0.32 + random() * 0.32;
            const length = 1.7 + random() * 2.2;
            const point = roadPointAt(z, side * (7.5 + random() * 1.6));
            matrix.compose(
                new THREE.Vector3(point.x, point.y + height * 0.22, point.z),
                rotation,
                new THREE.Vector3(width, height, length)
            );
            snowBanks.setMatrixAt(bankIndex++, matrix);
        }
    }
    snowBanks.count = bankIndex;
    snowBanks.instanceMatrix.needsUpdate = true;
    group.add(snowBanks);

    const patchCount = 220;
    const snowPatches = new THREE.InstancedMesh(
        snowDriftGeometry,
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        patchCount
    );
    const patchColors = [0xe3edf7, 0xf2f6fb, 0xffffff];
    for (let i = 0; i < patchCount; i++) {
        const z = randomRoadZ(random);
        const side = random() < 0.5 ? -1 : 1;
        const point = roadPointAt(z, side * (9 + random() * 71));
        const patchScale = new THREE.Vector3(
            0.8 + random() * 1.8,
            0.12 + random() * 0.08,
            0.5 + random() * 1.2
        );
        matrix.compose(
            new THREE.Vector3(point.x, point.y + patchScale.y * 0.5, point.z),
            new THREE.Quaternion().setFromAxisAngle(up, random() * Math.PI),
            patchScale
        );
        snowPatches.setMatrixAt(i, matrix);
        snowPatches.setColorAt(i, new THREE.Color(patchColors[i % patchColors.length]));
    }
    snowPatches.instanceMatrix.needsUpdate = true;
    snowPatches.instanceColor.needsUpdate = true;
    group.add(snowPatches);

    const snowmanCount = 60;
    const snowmen = new THREE.InstancedMesh(
        snowmanBodyGeometry,
        new THREE.MeshLambertMaterial({ color: 0xf7fbff }),
        snowmanCount
    );
    const snowmanHeads = new THREE.InstancedMesh(
        snowmanHeadGeometry,
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        snowmanCount
    );
    const snowmanNoses = new THREE.InstancedMesh(
        snowmanNoseGeometry,
        new THREE.MeshLambertMaterial({ color: 0xff9148 }),
        snowmanCount
    );
    const snowmanEyes = new THREE.InstancedMesh(
        snowmanEyeGeometry,
        new THREE.MeshLambertMaterial({ color: 0x263244 }),
        snowmanCount * 2
    );
    const snowmanScarves = new THREE.InstancedMesh(
        snowmanScarfGeometry,
        new THREE.MeshLambertMaterial({ color: 0xd94452 }),
        snowmanCount
    );
    const snowmanUp = new THREE.Vector3(0, 1, 0);
    const snowmanForward = new THREE.Vector3();
    const snowmanRight = new THREE.Vector3();
    const snowmanFacing = new THREE.Quaternion();
    let eyeIndex = 0;
    for (let i = 0; i < snowmanCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const faceYaw = -side * Math.PI / 4;
        snowmanForward.set(Math.sin(faceYaw), 0, Math.cos(faceYaw));
        snowmanRight.set(Math.cos(faceYaw), 0, -Math.sin(faceYaw));
        const z = randomRoadZ(random);
        const point = roadPointAt(z, side * (10 + random() * 16));
        const size = 0.8 + random() * 0.45;
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.52 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmen.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 1.25 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmanHeads.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(point.x, point.y + 0.9 * size, point.z),
            identity,
            new THREE.Vector3(size, size, size)
        );
        snowmanScarves.setMatrixAt(i, matrix);
        matrix.compose(
            new THREE.Vector3(
                point.x + snowmanForward.x * 0.32 * size,
                point.y + 1.26 * size,
                point.z + snowmanForward.z * 0.32 * size
            ),
            snowmanFacing.setFromUnitVectors(snowmanUp, snowmanForward),
            new THREE.Vector3(size, size, size)
        );
        snowmanNoses.setMatrixAt(i, matrix);
        for (const eyeOffset of [-0.12, 0.12]) {
            matrix.compose(
                new THREE.Vector3(
                    point.x + (snowmanForward.x * 0.29 + snowmanRight.x * eyeOffset) * size,
                    point.y + 1.36 * size,
                    point.z + (snowmanForward.z * 0.29 + snowmanRight.z * eyeOffset) * size
                ),
                identity,
                new THREE.Vector3(size, size, size)
            );
            snowmanEyes.setMatrixAt(eyeIndex++, matrix);
        }
    }
    [snowmen, snowmanHeads, snowmanNoses, snowmanEyes, snowmanScarves].forEach(mesh => {
        mesh.instanceMatrix.needsUpdate = true;
    });
    group.add(snowmen, snowmanHeads, snowmanNoses, snowmanEyes, snowmanScarves);
    return { snowmen, snowmanHeads, snowmanNoses, snowmanEyes, snowmanScarves };
}
// Christmas demo: snowmen, decorated trees, candy canes, and oversized presents
const christmasGroup = new THREE.Group();
christmasGroup.visible = false;
scene.add(christmasGroup);
// Reuse the shared terrain shape with a winter material for Demo 2.
const christmasGround = new THREE.Mesh(
    hillTerrainGeometry,
    new THREE.MeshLambertMaterial({ color: 0xe6edf7 })
);
christmasGround.rotation.x = -Math.PI / 2;
christmasGroup.add(christmasGround);
// Demo 2 sky: generate star points and soft glows from one seeded distribution.
const christmasSkyStarCount = 900;
const christmasSkyStarGeometry = new THREE.OctahedronGeometry(0.07, 0);
const christmasSkyGlowGeometry = new THREE.SphereGeometry(0.3, 6, 4);
const christmasSkyStars = new THREE.InstancedMesh(
    christmasSkyStarGeometry,
    new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    christmasSkyStarCount
);
const christmasSkyGlows = new THREE.InstancedMesh(
    christmasSkyGlowGeometry,
    new THREE.MeshBasicMaterial({
        color: 0xffd66b,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
    }),
    christmasSkyStarCount
);
const christmasSkyRandom = seededRandom(4109);
const christmasStarColors = [0xffffcc, 0xffe066, 0xffd37a];
for (let i = 0; i < christmasSkyStarCount; i++) {
    const point = roadPointAt(
        randomRoadZ(christmasSkyRandom),
        (christmasSkyRandom() - 0.5) * 220
    );
    const position = new THREE.Vector3(
        point.x,
        point.y + 35 + christmasSkyRandom() * 35,
        point.z
    );
    const scale = 0.7 + christmasSkyRandom() * 1.1;
    detailMatrix.compose(
        position,
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    christmasSkyStars.setMatrixAt(i, detailMatrix);
    christmasSkyStars.setColorAt(
        i,
        new THREE.Color(christmasStarColors[i % christmasStarColors.length])
    );
    detailMatrix.compose(
        position,
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    christmasSkyGlows.setMatrixAt(i, detailMatrix);
}
christmasSkyStars.instanceMatrix.needsUpdate = true;
christmasSkyStars.instanceColor.needsUpdate = true;
christmasSkyGlows.instanceMatrix.needsUpdate = true;
christmasGroup.add(christmasSkyGlows, christmasSkyStars);
// Demo 2 snowfall: initialize seeded flakes and retain per-flake data for animation updates.
const christmasSnowfallCount = 2400;
const christmasSnowRandom = seededRandom(8853);
const christmasSnowPositions = new Float32Array(christmasSnowfallCount * 3);
const christmasSnowGroundHeights = new Float32Array(christmasSnowfallCount);
const christmasSnowBaseX = new Float32Array(christmasSnowfallCount);
const christmasSnowBaseZ = new Float32Array(christmasSnowfallCount);
const christmasSnowWindPhases = new Float32Array(christmasSnowfallCount);
const christmasSnowFallSpeeds = new Float32Array(christmasSnowfallCount);
for (let i = 0; i < christmasSnowfallCount; i++) {
    const point = roadPointAt(
        randomRoadZ(christmasSnowRandom),
        (christmasSnowRandom() - 0.5) * 90
    );
    christmasSnowBaseX[i] = point.x;
    christmasSnowBaseZ[i] = point.z;
    christmasSnowGroundHeights[i] = point.y;
    christmasSnowPositions[i * 3] = point.x;
    christmasSnowPositions[i * 3 + 1] = point.y + 4 + christmasSnowRandom() * 16;
    christmasSnowPositions[i * 3 + 2] = point.z;
    christmasSnowWindPhases[i] = christmasSnowRandom() * Math.PI * 2;
    christmasSnowFallSpeeds[i] = 1.2 + christmasSnowRandom() * 1.8;
}
const christmasSnowGeometry = new THREE.BufferGeometry();
christmasSnowGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(christmasSnowPositions, 3).setUsage(THREE.DynamicDrawUsage)
);
const christmasSnowfall = new THREE.Points(
    christmasSnowGeometry,
    new THREE.PointsMaterial({
        color: 0xe9f3ff,
        size: 0.16,
        transparent: true,
        opacity: 0.9,
        depthWrite: false
    })
);
christmasSnowfall.frustumCulled = false;
christmasGroup.add(christmasSnowfall);
let activeSnowflakeCount = 1400;
function setSnowflakeCount(count) {
    activeSnowflakeCount = count;
    christmasSnowGeometry.setDrawRange(0, activeSnowflakeCount);
}
// Animate falling flakes, recycle them above ground, and add gentle wind drift.
function updateChristmasSnowfall(delta, time) {
    for (let i = 0; i < activeSnowflakeCount; i++) {
        const index = i * 3;
        let y = christmasSnowPositions[index + 1] - christmasSnowFallSpeeds[i] * delta;
        if (y < christmasSnowGroundHeights[i] + 0.5) {
            y = christmasSnowGroundHeights[i] + 5 + christmasSnowRandom() * 15;
        }
        const drift = time * 0.55 + christmasSnowWindPhases[i];
        christmasSnowPositions[index] = christmasSnowBaseX[i] + Math.sin(drift) * 0.45;
        christmasSnowPositions[index + 1] = y;
        christmasSnowPositions[index + 2] = christmasSnowBaseZ[i] + Math.cos(drift * 0.8) * 0.3;
    }
    christmasSnowGeometry.attributes.position.needsUpdate = true;
}
// Add the reusable road surface and generated roadside snow details.
const snowmanMeshes = addSnowDetails(christmasGroup, 7731);
addRoadStreamSet(
    christmasGroup,
    new THREE.MeshLambertMaterial({ color: 0x34394d, side: THREE.DoubleSide }),
    new THREE.MeshLambertMaterial({ color: 0xf3e7d0, side: THREE.DoubleSide }),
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

// Demo 2 forest: place shared spruce tiers, then add a top star and surface-following ornaments.
const christmasRandom = seededRandom(1224);
const christmasTreeCount = 1660;
const christmasTreeRows = [12, 18, 24, 30, 36, 42, 50, 54, 58];
const christmasTreeRowCounts = [31, 38, 45, 52, 59, 70, 120, 207, 208];
const christmasTreeScaleMax = [1.65, 1.6, 1.5, 1.35, 1.2, 1.1, 1.0, 0.9, 0.8];
const christmasTreeFootprints = [];
const christmasCrownPrefixCounts = [0];
const christmasTrunks = new THREE.InstancedMesh(
    pineTrunkGeometry,
    new THREE.MeshLambertMaterial({ color: 0x71503a }),
    christmasTreeCount
);
const christmasCrowns = new THREE.InstancedMesh(
    pineGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    christmasTreeCount * crownTierHeights.length
);
const christmasStarShape = new THREE.Shape();
for (let point = 0; point < 10; point++) {
    const angle = -Math.PI / 2 + point * Math.PI / 5;
    const radius = point % 2 === 0 ? 1 : 0.46;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) christmasStarShape.moveTo(x, y);
    else christmasStarShape.lineTo(x, y);
}
christmasStarShape.closePath();
const christmasStarGeometry = new THREE.ExtrudeGeometry(christmasStarShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.025,
    bevelThickness: 0.025
});
christmasStarGeometry.translate(0, 0, -0.08);
const christmasStars = new THREE.InstancedMesh(
    christmasStarGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffd84d, emissive: 0x604000 }),
    christmasTreeCount
);
const christmasStarCores = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.075, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xfff0a8, toneMapped: false }),
    christmasTreeCount
);
const ornaments = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.13, 6, 5),
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    christmasTreeCount * 8
);
const ornamentColors = [0xff4b4b, 0xffd84d, 0x58d9ff, 0xff74c8];
const christmasCrownColors = [0x1b8558, 0x16734f, 0x105f45];
const christmasTreeShadeRandom = seededRandom(9047);
const ornamentHeights = [0.85, 1.25, 1.65, 2.05, 2.45, 2.85, 3.25, 3.65];
let ornamentIndex = 0;
let crownIndex = 0;
for (let i = 0; i < christmasTreeCount; i++) {
    const { point, rowIndex } = forestTreePosition(
        i,
        christmasRandom,
        christmasTreeRows,
        christmasTreeRowCounts
    );
    const scale = 0.55 + christmasRandom() * (christmasTreeScaleMax[rowIndex] - 0.55);
    const treeShade = 0.92 + christmasTreeShadeRandom() * 0.16;
    christmasTreeFootprints.push({ x: point.x, z: point.z, radius: scale * 2.05 });
    if (point.z > aheadScenerySourceZ) {
        christmasTreeFootprints.push({
            x: point.x - roadLoopDelta.x,
            z: point.z - roadLoopDelta.z,
            radius: scale * 2.05
        });
    }
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + 0.9 * scale, point.z),
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    christmasTrunks.setMatrixAt(i, detailMatrix);
    const crownSections = [];
    const foliageCount = crownTierHeights.length;
    let topSpruceTier;
    generateSpruceFoliage(
        christmasCrowns,
        detailMatrix,
        crownIndex,
        point,
        scale,
        christmasRandom,
        foliageCount,
        (tier, instanceIndex, tierTransform) => {
            crownSections.push(tierTransform);
            if (tier === foliageCount - 1) topSpruceTier = tierTransform;
            christmasCrowns.setColorAt(
                instanceIndex,
                new THREE.Color(christmasCrownColors[tier % christmasCrownColors.length]).multiplyScalar(
                    treeShade * (0.97 + christmasTreeShadeRandom() * 0.06)
                )
            );
        }
    );
    crownIndex += foliageCount;
    christmasCrownPrefixCounts.push(crownIndex);
    const starPosition = new THREE.Vector3(
        topSpruceTier.x,
        topSpruceTier.y + topSpruceTier.halfHeight + 0.13 * scale,
        topSpruceTier.z
    );
    detailMatrix.compose(
        starPosition,
        detailQuaternion,
        new THREE.Vector3(0.28 * scale, 0.28 * scale, 0.28 * scale)
    );
    christmasStars.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(starPosition.x, starPosition.y, starPosition.z + 0.045 * scale),
        detailQuaternion,
        new THREE.Vector3(scale, scale, scale)
    );
    christmasStarCores.setMatrixAt(i, detailMatrix);
    for (let j = 0; j < ornamentHeights.length; j++) {
        const angle = christmasRandom() * Math.PI * 2;
        const ornamentY = point.y + ornamentHeights[j] * scale;
        let surfaceRadius = 0;
        for (const section of crownSections) {
            const relativeY = ornamentY - section.y;
            if (Math.abs(relativeY) > section.halfHeight) continue;
            const taper = 0.5 - relativeY / (2 * section.halfHeight);
            const centerOffset = (section.x - point.x) * Math.cos(angle)
                + (section.z - point.z) * Math.sin(angle);
            surfaceRadius = Math.max(surfaceRadius, centerOffset + section.radius * taper);
        }
        const ornamentScale = scale * (0.75 + christmasRandom() * 0.5);
        const radius = Math.max(0.03 * scale, surfaceRadius - ornamentScale * 0.04);
        const ornamentX = point.x + Math.cos(angle) * radius;
        const ornamentZ = point.z + Math.sin(angle) * radius;
        detailMatrix.compose(
            new THREE.Vector3(ornamentX, ornamentY, ornamentZ),
            detailQuaternion,
            new THREE.Vector3(ornamentScale, ornamentScale, ornamentScale)
        );
        ornaments.setMatrixAt(ornamentIndex, detailMatrix);
        ornaments.setColorAt(ornamentIndex, new THREE.Color(ornamentColors[ornamentIndex % ornamentColors.length]));
        ornamentIndex++;
    }
}
christmasCrowns.count = crownIndex;
christmasTrunks.instanceMatrix.needsUpdate = true;
christmasCrowns.instanceMatrix.needsUpdate = true;
christmasCrowns.instanceColor.needsUpdate = true;
christmasStars.instanceMatrix.needsUpdate = true;
christmasStarCores.instanceMatrix.needsUpdate = true;
ornaments.instanceMatrix.needsUpdate = true;
ornaments.instanceColor.needsUpdate = true;
christmasGroup.add(
    christmasTrunks,
    christmasCrowns,
    christmasStars,
    christmasStarCores,
    ornaments
);

// Demo 2 presents: reject placements that overlap trees or previously placed gifts.
const presentCount = 240;
const presentPalette = [0xd92f45, 0x16865a, 0x7650b5, 0xe9a528];
const presentGeometry = new THREE.BoxGeometry(1, 1, 1);
const presentBoxes = new THREE.InstancedMesh(
    presentGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    presentCount
);
const presentLids = new THREE.InstancedMesh(
    presentGeometry,
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    presentCount
);
const presentRibbonX = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.16, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
    presentCount
);
const presentRibbonZ = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 0.16),
    new THREE.MeshLambertMaterial({ color: 0xffdc68 }),
    presentCount
);
const presentBows = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.16, 6, 5),
    new THREE.MeshLambertMaterial({ color: 0xffe6a0 }),
    presentCount
);
const presentRandom = seededRandom(7822);
const christmasPresentFootprints = [];
for (let i = 0; i < presentCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    let point = null;
    let size = 0;
    for (let attempt = 0; attempt < 128 && point === null; attempt++) {
        const candidateSize = attempt < 96
            ? 0.6 + presentRandom() * 1.55
            : 0.5 + presentRandom() * 0.5;
        const candidate = roadPointAt(
            randomRoadZ(presentRandom),
            side * (8.5 + presentRandom() * 18)
        );
        const radius = candidateSize * 0.72;
        const candidateLocations = [{ x: candidate.x, z: candidate.z }];
        if (candidate.z > aheadScenerySourceZ) {
            candidateLocations.push({
                x: candidate.x - roadLoopDelta.x,
                z: candidate.z - roadLoopDelta.z
            });
        }
        const overlapsTrees = candidateLocations.some(location => (
            christmasTreeFootprints.some(tree => {
                const dx = location.x - tree.x;
                const dz = location.z - tree.z;
                const clearance = tree.radius + radius + 0.15;
                return dx * dx + dz * dz < clearance * clearance;
            })
        ));
        const overlapsPresents = candidateLocations.some(location => (
            christmasPresentFootprints.some(present => {
                const dx = location.x - present.x;
                const dz = location.z - present.z;
                const clearance = radius + present.radius + 0.15;
                return dx * dx + dz * dz < clearance * clearance;
            })
        ));
        if (overlapsTrees || overlapsPresents) continue;
        point = candidate;
        size = candidateSize;
        for (const location of candidateLocations) {
            christmasPresentFootprints.push({ ...location, radius });
        }
    }
    if (point === null) throw new Error('Unable to place a Christmas present without overlap');
    const height = size * 0.76;
    const rotation = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        (presentRandom() - 0.5) * 0.5
    );
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + height / 2, point.z),
        rotation,
        new THREE.Vector3(size, height, size)
    );
    presentBoxes.setMatrixAt(i, detailMatrix);
    const color = new THREE.Color(presentPalette[i % presentPalette.length]);
    presentBoxes.setColorAt(i, color);
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + height + size * 0.1, point.z),
        rotation,
        new THREE.Vector3(size * 1.12, size * 0.2, size * 1.12)
    );
    presentLids.setMatrixAt(i, detailMatrix);
    presentLids.setColorAt(i, color.clone().multiplyScalar(1.18));
    const ribbonHeight = height + size * 0.2;
    const ribbonExtra = size * 0.01;
    detailMatrix.compose(
        new THREE.Vector3(
            point.x,
            point.y + ribbonHeight / 2 + ribbonExtra / 2,
            point.z
        ),
        rotation,
        new THREE.Vector3(size, ribbonHeight + ribbonExtra, size * 1.14)
    );
    presentRibbonX.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(
            point.x,
            point.y + ribbonHeight / 2 + ribbonExtra / 2,
            point.z
        ),
        rotation,
        new THREE.Vector3(size * 1.14, ribbonHeight + ribbonExtra, size)
    );
    presentRibbonZ.setMatrixAt(i, detailMatrix);
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + height + size * 0.22, point.z),
        rotation,
        new THREE.Vector3(size, size, size)
    );
    presentBows.setMatrixAt(i, detailMatrix);
}
[presentBoxes, presentLids, presentRibbonX, presentRibbonZ, presentBows].forEach(mesh => {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
});
christmasGroup.add(presentBoxes, presentLids, presentRibbonX, presentRibbonZ, presentBows);

// Demo 2 candy canes: assemble poles, three stripes, and curved hooks along the roadside.
const candyCount = 60;
const candyPoles = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.12, 0.12, 1.45, 7),
    new THREE.MeshLambertMaterial({ color: 0xf6f1e8 }),
    candyCount
);
const candyStripes = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.18, 7),
    new THREE.MeshLambertMaterial({ color: 0xe64049 }),
    candyCount * 3
);
const candyHooks = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.22, 0.085, 6, 12, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0xe64049 }),
    candyCount
);
const candyRandom = seededRandom(6721);
const candyUp = new THREE.Vector3(0, 1, 0);
const candyRotation = new THREE.Quaternion();
const candyHookOffset = new THREE.Vector3();
let candyStripeIndex = 0;
for (let i = 0; i < candyCount; i++) {
    const positionIndex = (i * 37) % candyCount;
    const side = positionIndex % 2 === 0 ? -1 : 1;
    const z = roadStartZ + positionIndex * ((roadEndZ - roadStartZ) / candyCount);
    const point = roadPointAt(z, side * 8.3);
    candyRotation.setFromAxisAngle(candyUp, candyRandom() * Math.PI * 2);
    detailMatrix.compose(
        new THREE.Vector3(point.x, point.y + 0.73, point.z),
        candyRotation,
        new THREE.Vector3(1, 1, 1)
    );
    candyPoles.setMatrixAt(i, detailMatrix);
    for (const height of [0.42, 0.82, 1.22]) {
        detailMatrix.compose(
            new THREE.Vector3(point.x, point.y + height, point.z),
            candyRotation,
            new THREE.Vector3(1, 1, 1)
        );
        candyStripes.setMatrixAt(candyStripeIndex++, detailMatrix);
    }
    candyHookOffset.set(0.22, 0, 0).applyQuaternion(candyRotation);
    detailMatrix.compose(
        new THREE.Vector3(
            point.x + candyHookOffset.x,
            point.y + 1.48,
            point.z + candyHookOffset.z
        ),
        candyRotation,
        new THREE.Vector3(1, 1, 1)
    );
    candyHooks.setMatrixAt(i, detailMatrix);
}
candyPoles.instanceMatrix.needsUpdate = true;
candyStripes.instanceMatrix.needsUpdate = true;
candyHooks.instanceMatrix.needsUpdate = true;
christmasGroup.add(candyPoles, candyStripes, candyHooks);
christmasGroup.add(...createRoadsideFence(
    new THREE.MeshLambertMaterial({ color: 0xf2eee4 }),
    new THREE.MeshLambertMaterial({ color: 0xc7394b })
));
addRoadsideFog(
    christmasGroup,
    1226,
    fogToneByScene.christmas,
    sceneBackgroundColors.christmas
);
christmasGroup.add(...createRoadsideSmileSigns());
addAheadSceneryCopies(christmasGroup);

return {
    christmasGroup,
    christmasGround,
    christmasSkyStars,
    christmasSkyGlows,
    christmasSnowGeometry,
    snowDriftGeometry,
    updateChristmasSnowfall,
    setSnowflakeCount,
    snowmanMeshes,
    christmasTrunks,
    christmasCrowns,
    christmasCrownPrefixCounts,
    christmasStars,
    christmasStarCores,
    ornaments,
    ornamentHeights,
    presentBoxes,
    presentLids,
    presentRibbonX,
    presentRibbonZ,
    presentBows,
    candyPoles,
    candyStripes,
    candyHooks,
    christmasStarGeometry
};
}
