// Create the centered tiered foliage generator shared by conifer species.
export function createTieredFoliageGenerator(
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
            const height = THREE.MathUtils.lerp(tierHeights[lower], tierHeights[upper], blend);
            const width = THREE.MathUtils.lerp(tierWidths[lower], tierWidths[upper], blend);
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
