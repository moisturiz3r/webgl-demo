export const broadleafTierHeights = [2.05, 2.7, 2.35];
const leafColors = [0x4f8138, 0x326b2c, 0x5c873e];

export function addSummerBroadleafFoliage(
    THREE,
    {
        crowns,
        leafClusters,
        matrix,
        treeIndex,
        leafClusterIndex,
        point,
        scale,
        treeShade,
        random,
        treeShadeRandom,
        foliageRandom,
        crownColors,
        tierQuaternion,
        tierScale
    }
) {
    for (let tier = 0; tier < broadleafTierHeights.length; tier++) {
        const crownIndex = treeIndex * broadleafTierHeights.length + tier;
        const crownOffset = 0.55;
        const crownX = point.x + (random() - 0.5) * crownOffset * scale;
        const crownZ = point.z + (random() - 0.5) * crownOffset * scale;
        const crownHeight = broadleafTierHeights[tier] + (random() - 0.5) * 0.28;
        matrix.compose(
            new THREE.Vector3(crownX, point.y + crownHeight * scale, crownZ),
            tierQuaternion,
            tierScale.set(scale * 0.02, 0.02, scale * 0.02)
        );
        crowns.setMatrixAt(crownIndex, matrix);
        crowns.setColorAt(
            crownIndex,
            new THREE.Color(crownColors[tier]).multiplyScalar(
                treeShade * (0.97 + treeShadeRandom() * 0.06)
            )
        );
        const angle = foliageRandom() * Math.PI * 2;
        const radius = (0.16 + foliageRandom() * 0.24) * scale;
        const clusterScale = (1.05 + foliageRandom() * 0.35) * scale;
        matrix.compose(
            new THREE.Vector3(
                crownX + Math.cos(angle) * radius,
                point.y + (crownHeight + (foliageRandom() - 0.5) * 0.35) * scale,
                crownZ + Math.sin(angle) * radius
            ),
            new THREE.Quaternion(),
            new THREE.Vector3(clusterScale, clusterScale, clusterScale)
        );
        leafClusters.setMatrixAt(leafClusterIndex, matrix);
        leafClusters.setColorAt(
            leafClusterIndex,
            new THREE.Color(leafColors[tier]).multiplyScalar(
                treeShade * (0.97 + treeShadeRandom() * 0.06)
            )
        );
        leafClusterIndex++;
    }
    return leafClusterIndex;
}

export function createSummerBroadleafTree(THREE, random) {
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6),
        new THREE.MeshLambertMaterial({ color: 0x7a4d31 })
    );
    trunk.position.y = 0.9;
    const crowns = new THREE.InstancedMesh(
        new THREE.ConeGeometry(1.15, 2, 7),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        broadleafTierHeights.length
    );
    const leafClusters = new THREE.InstancedMesh(
        new THREE.DodecahedronGeometry(0.46, 0),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        broadleafTierHeights.length
    );
    addSummerBroadleafFoliage(THREE, {
        crowns,
        leafClusters,
        matrix: new THREE.Matrix4(),
        treeIndex: 0,
        leafClusterIndex: 0,
        point: new THREE.Vector3(),
        scale: 1,
        treeShade: 1,
        random,
        treeShadeRandom: random,
        foliageRandom: random,
        crownColors: [0x34652d, 0x3c7132, 0x2e5e29],
        tierQuaternion: new THREE.Quaternion(),
        tierScale: new THREE.Vector3()
    });
    crowns.instanceMatrix.needsUpdate = true;
    crowns.instanceColor.needsUpdate = true;
    leafClusters.instanceMatrix.needsUpdate = true;
    leafClusters.instanceColor.needsUpdate = true;
    const tree = new THREE.Group();
    tree.add(trunk, crowns, leafClusters);
    return tree;
}
