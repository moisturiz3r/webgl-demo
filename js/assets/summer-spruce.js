const pineTierHeights = [1.55, 2.45, 3.25];
const pineTierWidths = [1.35, 1.05, 0.78];
const pineTierColors = [0x34652d, 0x3c7132, 0x2e5e29];

function createTieredFoliageGenerator(
    THREE,
    tierHeights,
    tierWidths,
    tierQuaternion,
    tierScale
) {
    return function generateTieredFoliage(
        mesh,
        matrix,
        firstIndex,
        point,
        scale,
        random,
        tierCount,
        onTierGenerated
    ) {
        for (let tier = 0; tier < tierCount; tier++) {
            const progress = tier / (tierCount - 1) * (tierHeights.length - 1);
            const lower = Math.floor(progress);
            const upper = Math.min(lower + 1, tierHeights.length - 1);
            const blend = progress - lower;
            const height = THREE.MathUtils.lerp(
                tierHeights[lower],
                tierHeights[upper],
                blend
            );
            const width = THREE.MathUtils.lerp(
                tierWidths[lower],
                tierWidths[upper],
                blend
            );
            const offsetX = (random() - 0.5) * 0.08 * scale;
            const offsetZ = (random() - 0.5) * 0.08 * scale;
            const crownHeight = height + (random() - 0.5) * 0.28;
            const crownWidth = width * (0.97 + random() * 0.06);
            const x = point.x + (tier === 0 ? 0 : offsetX);
            const z = point.z + (tier === 0 ? 0 : offsetZ);
            const y = point.y + crownHeight * scale;
            matrix.compose(
                new THREE.Vector3(x, y, z),
                tierQuaternion,
                tierScale.set(scale * crownWidth, scale, scale * crownWidth)
            );
            const instanceIndex = firstIndex + tier;
            mesh.setMatrixAt(instanceIndex, matrix);
            onTierGenerated(tier, instanceIndex, {
                x,
                y,
                z,
                radius: 1.15 * crownWidth * scale,
                halfHeight: scale
            });
        }
    };
}

export function createPineFoliageGenerator(
    THREE,
    tierQuaternion,
    tierScale
) {
    return createTieredFoliageGenerator(
        THREE,
        pineTierHeights,
        pineTierWidths,
        tierQuaternion,
        tierScale
    );
}

export function createSpruceFoliageGenerator(
    THREE,
    tierHeights,
    tierWidths,
    tierQuaternion,
    tierScale
) {
    return createTieredFoliageGenerator(
        THREE,
        tierHeights,
        tierWidths,
        tierQuaternion,
        tierScale
    );
}

export function createPineTree(THREE, random) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6),
        new THREE.MeshLambertMaterial({ color: 0x7a4d31 })
    );
    trunk.position.y = 0.9;
    tree.add(trunk);

    const crowns = new THREE.InstancedMesh(
        new THREE.ConeGeometry(1.15, 2, 7),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        pineTierHeights.length
    );
    const matrix = new THREE.Matrix4();
    const tierQuaternion = new THREE.Quaternion();
    const tierScale = new THREE.Vector3();
    const generatePineFoliage = createPineFoliageGenerator(
        THREE,
        tierQuaternion,
        tierScale
    );
    generatePineFoliage(
        crowns,
        matrix,
        0,
        new THREE.Vector3(0, 0, 0),
        1,
        random,
        pineTierHeights.length,
        (tier, crownIndex) => {
            crowns.setColorAt(crownIndex, new THREE.Color(pineTierColors[tier]));
        }
    );
    crowns.instanceMatrix.needsUpdate = true;
    if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
    tree.add(crowns);
    return tree;
}
