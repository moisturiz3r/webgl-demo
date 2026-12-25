// Build Demo 3's room, hamster model, and speed-driven animations.
export function createHamsterScene(THREE, scene, christmasStarGeometry, seededRandom) {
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

// Demo 3 room shell: generate the floor, walls, window frame, glass, and snow accents.
const roomWallMaterial = new THREE.MeshLambertMaterial({ color: 0xf0dcbf });
const roomFloorMaterial = new THREE.MeshLambertMaterial({ color: 0x77482f });
const roomTrimMaterial = new THREE.MeshLambertMaterial({ color: 0xffe6bd });
addHamsterBox(30, 0.3, 28, 0, -0.15, -1, roomFloorMaterial);
addHamsterBox(28, 13, 0.35, 0, 6.5, -8, roomWallMaterial);
addHamsterBox(0.35, 13, 28, -14, 6.5, 5, roomWallMaterial);
addHamsterBox(0.35, 13, 28, 14, 6.5, 5, roomWallMaterial);
addHamsterBox(28, 0.35, 28, 0, 13, 5.5, roomWallMaterial);

const windowGlassMaterial = new THREE.MeshLambertMaterial({ color: 0x8bc7e8, emissive: 0x16344d });
addHamsterBox(6.2, 5.0, 0.12, -5.7, 6.0, -7.62, roomTrimMaterial);
addHamsterBox(5.85, 4.65, 0.08, -5.7, 6.0, -7.52, windowGlassMaterial);
addHamsterBox(0.12, 4.7, 0.1, -5.7, 6.0, -7.42, roomTrimMaterial);
addHamsterBox(6.0, 0.12, 0.1, -5.7, 6.0, -7.42, roomTrimMaterial);
for (let i = 0; i < 7; i++) {
    const snowflake = new THREE.Mesh(
        new THREE.SphereGeometry(0.07 + (i % 3) * 0.025, 6, 5),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    snowflake.position.set(-8.0 + (i % 4) * 1.5, 5.0 + Math.floor(i / 4) * 1.1, -7.4);
    hamsterGroup.add(snowflake);
}

// Demo 3 television stand: assemble the console, drawers, frame, and supporting legs.
const tvConsoleX = -5.7;
const tvConsoleMaterial = new THREE.MeshLambertMaterial({ color: 0x626c74 });
const tvConsoleTopMaterial = new THREE.MeshLambertMaterial({ color: 0x828c94 });
const tvDrawerMaterial = new THREE.MeshLambertMaterial({ color: 0x505a63 });
const tvHandleMaterial = new THREE.MeshLambertMaterial({ color: 0x303940 });
const tvFrameMaterial = new THREE.MeshLambertMaterial({ color: 0x707a83 });
const tvStandMaterial = new THREE.MeshLambertMaterial({ color: 0x424c55 });
const tvOffScreenMaterial = new THREE.MeshBasicMaterial({ color: 0x05070a });
addHamsterBox(4.0, 0.65, 0.82, tvConsoleX, 0.49, -7.15, tvConsoleMaterial);
addHamsterBox(4.25, 0.14, 1.1, tvConsoleX, 0.885, -7.15, tvConsoleTopMaterial);
for (const x of [tvConsoleX - 1.65, tvConsoleX + 1.65]) {
    for (const z of [-7.56, -6.9]) {
        addHamsterBox(0.18, 0.28, 0.18, x, 0.14, z, tvStandMaterial);
    }
}
for (const x of [tvConsoleX - 1.2, tvConsoleX, tvConsoleX + 1.2]) {
    for (const y of [0.31, 0.54]) {
        addHamsterBox(1.05, 0.17, 0.04, x, y, -6.70, tvDrawerMaterial);
        addHamsterBox(0.16, 0.035, 0.035, x, y, -6.66, tvHandleMaterial);
    }
}
addHamsterBox(3.35, 1.95, 0.18, tvConsoleX, 2.0, -7.3, tvFrameMaterial);
addHamsterBox(3.12, 1.7, 0.04, tvConsoleX, 2.0, -7.18, tvOffScreenMaterial);
const tvLegGeometry = new THREE.CylinderGeometry(0.11, 0.16, 1, 8);
const tvLegUp = new THREE.Vector3(0, 1, 0);
const tvStandTop = new THREE.Vector3(tvConsoleX, 1.25, -7.75);
const tvStandFoot = new THREE.Vector3(tvConsoleX, 1.025, -7.58);
const tvStandDirection = new THREE.Vector3().subVectors(tvStandFoot, tvStandTop);
const tvCenterLeg = new THREE.Mesh(tvLegGeometry, tvStandMaterial);
tvCenterLeg.position.copy(tvStandTop).add(tvStandFoot).multiplyScalar(0.5);
tvCenterLeg.quaternion.setFromUnitVectors(tvLegUp, tvStandDirection.clone().normalize());
tvCenterLeg.scale.y = tvStandDirection.length();
hamsterGroup.add(tvCenterLeg);
addHamsterBox(1.25, 0.07, 0.6, tvConsoleX, 0.99, -7.3, tvStandMaterial);

// Demo 3 wall garland: build the curved strand and distribute colored bulbs along it.
const garlandCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-12, 9.8, -7.42),
    new THREE.Vector3(-7, 8.6, -7.42),
    new THREE.Vector3(-2, 9.5, -7.42),
    new THREE.Vector3(3, 8.6, -7.42),
    new THREE.Vector3(8, 9.6, -7.42),
    new THREE.Vector3(12, 8.8, -7.42)
]);
hamsterGroup.add(new THREE.Mesh(
    new THREE.TubeGeometry(garlandCurve, 36, 0.12, 6, false),
    new THREE.MeshLambertMaterial({ color: 0x286043 })
));
const garlandBulbColors = [0xff4c57, 0xffd351, 0x67d9ff, 0xfff5dc];
for (let i = 0; i < 12; i++) {
    const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 7, 6),
        new THREE.MeshBasicMaterial({ color: garlandBulbColors[i % garlandBulbColors.length] })
    );
    bulb.position.copy(garlandCurve.getPoint(i / 11));
    bulb.position.y -= 0.13;
    hamsterGroup.add(bulb);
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
    const radius = Math.max(0.03, surfaceRadius - ornamentRadius * 0.35);
    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(ornamentRadius, 7, 6),
        new THREE.MeshLambertMaterial({
            color: [0xd93f4b, 0xffd34d, 0x5bc3df][i % 3],
            emissive: [0x30090c, 0x302000, 0x09212a][i % 3]
        })
    );
    ornament.position.set(
        roomTreeX + Math.cos(angle) * radius,
        ornamentY,
        roomTreeZ + Math.sin(angle) * radius
    );
    hamsterGroup.add(ornament);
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
    { x: 0, z: 0.8, halfWidth: 2.95, halfDepth: 1.75 },
    { x: tvConsoleX, z: -7.15, halfWidth: 2.2, halfDepth: 0.65 },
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
addHamsterBox(5.8, 0.35, 3.4, 0, tableTopY, 0.8, tableMaterial);
addHamsterBox(5.85, 0.08, 3.45, 0, tableTopY + 0.2, 0.8, tableMaterial);
addHamsterBox(4.35, 0.25, 0.32, 0, 1.36, 2.22, tableSideMaterial);
for (const x of [-2.35, 2.35]) {
    for (const z of [-0.35, 1.95]) {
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
const hamsterRoomLight = new THREE.PointLight(0xffc77d, 22, 32);
hamsterRoomLight.position.set(-2, 7.5, 4);
hamsterGroup.add(hamsterRoomLight);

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
    updateRun: updateHamsterRun
};
}
