// Generate Demo 1's forest, roadside plants, flowers, fence, and clouds.
import { createSummerBushes } from '../assets/summer-bushes.js';
import { createSummerClouds } from '../assets/summer-clouds.js';
import { createSummerFlowers } from '../assets/summer-flowers.js';
import { createSummerGrass } from '../assets/summer-grass.js';
import { createSummerRocks } from '../assets/summer-rocks.js';
import { createSummerTrees } from '../assets/summer-trees.js';

export function createSummerRoad(THREE, road) {
    const {
        roadGroup,
        seededRandom,
        createRoadsideFence,
        addRoadsideFog,
        addAheadSceneryCopies,
        createRoadsideSmileSigns,
        fogToneByScene,
        sceneBackgroundColors
    } = road;
    const summerTrees = createSummerTrees(THREE, road);
    const {
        trunks,
        crowns,
        leafClusters,
        trunkGeometry,
        crownGeometry,
        crownTierHeights,
        crownTierWidths,
        broadleafTierHeights,
        tierQuaternion: spruceTierQuaternion,
        tierScale: spruceTierScale,
        generateSpruceFoliage,
        summerTreeFootprints,
        addSummerFootprint,
        overlapsSummerFootprints
    } = summerTrees;
    roadGroup.add(trunks, crowns, leafClusters);

    const footprintHelpers = { addSummerFootprint, overlapsSummerFootprints };
    const summerBushAssets = createSummerBushes(
        THREE,
        road,
        summerTreeFootprints,
        footprintHelpers
    );
    const {
        bushes,
        bushLobesPerBush,
        bushLobeOffsets,
        bushLobeFactors,
        summerBushFootprints
    } = summerBushAssets;
    roadGroup.add(bushes);

    const detailRandom = seededRandom(8801);
    const grass = createSummerGrass(THREE, road, detailRandom);
    roadGroup.add(grass);

    const summerFlowerAssets = createSummerFlowers(
        THREE,
        road,
        summerTreeFootprints,
        summerBushFootprints,
        footprintHelpers
    );
    const {
        flowerStems,
        flowerCenters,
        flowerHeads,
        flowerTypeCount
    } = summerFlowerAssets;
    roadGroup.add(flowerStems, ...flowerHeads, flowerCenters);

    const rocks = createSummerRocks(THREE, road, detailRandom);
    roadGroup.add(rocks);

    roadGroup.add(...createRoadsideFence(
        new THREE.MeshLambertMaterial({ color: 0x9a7554 }),
        new THREE.MeshLambertMaterial({ color: 0x8f6b4b })
    ));

    const summerCloudAssets = createSummerClouds(THREE, road, detailRandom);
    const { clouds, mediumCloudCount, cloudCount } = summerCloudAssets;
    roadGroup.add(...clouds);

    addRoadsideFog(roadGroup, 4021, fogToneByScene.road, sceneBackgroundColors.road);
    roadGroup.add(...createRoadsideSmileSigns());
    addAheadSceneryCopies(roadGroup);

    return {
        trunks,
        crowns,
        leafClusters,
        bushes,
        bushLobesPerBush,
        bushLobeOffsets,
        bushLobeFactors,
        grass,
        flowerStems,
        flowerCenters,
        flowerHeads,
        flowerTypeCount,
        rocks,
        clouds,
        mediumCloudCount,
        cloudCount,
        trunkGeometry,
        crownGeometry,
        crownTierHeights,
        crownTierWidths,
        broadleafTierHeights,
        spruceTierQuaternion,
        spruceTierScale,
        generateSpruceFoliage
    };
}
