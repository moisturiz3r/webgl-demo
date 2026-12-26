import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createDemoOneAssetGallery } from './scenes/asset-testing.js';
import { createHamsterScene } from './scenes/hamster-room.js';
import { createRoadWorld } from './shared/road-world.js';
import { createSummerRoad } from './scenes/summer-road.js';
import { createChristmasRoad } from './scenes/christmas-road.js';
import { loadDefaultSettings } from './shared/default-settings.js';
import { createDetailInstanceCountSetter } from './shared/instance-detail.js';
import { initializeTranslations } from './shared/translations.js';

try {
const defaultSettings = await loadDefaultSettings();
const { translate } = await initializeTranslations(defaultSettings.language);
const container = document.getElementById('canvas-container');
const panHintArrow = document.querySelector('.pan-hint svg');
const panHintNudgeKeyframes = [
    { transform: 'translate(0, 0)', offset: 0 },
    { transform: 'translate(6px, 0)', offset: 0.0625 },
    { transform: 'translate(0, 0)', offset: 0.125 },
    { transform: 'translate(-6px, 0)', offset: 0.1875 },
    { transform: 'translate(0, 0)', offset: 0.25 },
    { transform: 'translate(0, 6px)', offset: 0.3125 },
    { transform: 'translate(0, 0)', offset: 0.375 },
    { transform: 'translate(0, -6px)', offset: 0.4375 },
    { transform: 'translate(0, 0)', offset: 0.5 },
    { transform: 'translate(6px, 0)', offset: 0.5625 },
    { transform: 'translate(0, 0)', offset: 0.625 },
    { transform: 'translate(-6px, 0)', offset: 0.6875 },
    { transform: 'translate(0, 0)', offset: 0.75 },
    { transform: 'translate(0, 6px)', offset: 0.8125 },
    { transform: 'translate(0, 0)', offset: 0.875 },
    { transform: 'translate(0, -6px)', offset: 0.9375 },
    { transform: 'translate(0, 0)', offset: 1 }
];
function nudgePanHintArrow() {
    panHintArrow.getAnimations().forEach(animation => animation.cancel());
    panHintArrow.animate(panHintNudgeKeyframes, {
        duration: 3200,
        delay: 500,
        easing: 'ease-in-out',
        fill: 'forwards'
    });
}
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080510);
scene.fog = new THREE.FogExp2(0x080510, 0.0025);
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    250
);
const supportedCameraFovs = new Set(['30', '45', '60', '90']);
let selectedCameraFov = 45;
function setCameraFov(value) {
    const fovValue = String(value);
    if (!supportedCameraFovs.has(fovValue)) {
        throw new RangeError(`Unsupported camera FOV: ${value}`);
    }
    const nextFov = Number(fovValue);
    selectedCameraFov = nextFov;
    camera.fov = nextFov;
    camera.updateProjectionMatrix();
    if (currentScene === 'testing') configureAssetTestingCamera();
}
camera.position.set(0, 1.2, 9);
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement); const controls = new OrbitControls(camera, renderer.domElement); 
controls.enableDamping = true; controls.dampingFactor = 0.045; controls.minDistance = 4; controls.maxDistance = 15;
controls.maxPolarAngle = Math.PI / 2 + THREE.MathUtils.degToRad(4);
controls.enableZoom = false;
controls.enablePan = false; controls.autoRotate = false; controls.autoRotateSpeed = 0.5;
controls.minAzimuthAngle = -THREE.MathUtils.degToRad(80);
controls.maxAzimuthAngle = THREE.MathUtils.degToRad(80);
let manualCameraInput = false;
let lastManualCameraInput = performance.now();
const hamsterCameraHomePosition = new THREE.Vector3();
const hamsterCameraHomeTarget = new THREE.Vector3();
controls.addEventListener('start', () => {
    manualCameraInput = true;
    lastManualCameraInput = performance.now();
});
controls.addEventListener('end', () => {
    manualCameraInput = false;
    lastManualCameraInput = performance.now();
});
const ambientLight = new THREE.AmbientLight(0x94a29a, 0.72);
scene.add(ambientLight);
const sunLight = new THREE.DirectionalLight(0xffe6c1, 2.5);
sunLight.castShadow = true;
sunLight.position.set(-14, 28, 58);
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -40;
sunLight.shadow.camera.right = 40;
sunLight.shadow.camera.top = 40;
sunLight.shadow.camera.bottom = -40;
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 140;
sunLight.shadow.bias = -0.0002;
sunLight.shadow.normalBias = 0.035;
sunLight.shadow.radius = 3;
sunLight.shadow.intensity = 0.45;
scene.add(sunLight);
scene.add(sunLight.target);
function positionSunLight(target, height = 20, lateralX = 14, lateralZ = 58) {
    sunLight.target.position.copy(target);
    sunLight.position.set(target.x - lateralX, target.y + height, target.z + lateralZ);
}
const purpleLight = new THREE.PointLight(0x8c35ff, 65, 20);
purpleLight.position.set(-4, 3, 4);
scene.add(purpleLight);
const goldLight = new THREE.PointLight(0xffbd42, 45, 20);
goldLight.position.set(4, -2, 3);
scene.add(goldLight);
const blueLight = new THREE.PointLight(0x247bff, 40, 20);
blueLight.position.set(0, 4, -5);
scene.add(blueLight);
const roadFollowLight = new THREE.PointLight(0xffbe87, 1500, 400, 2);
const roadFollowLightDirection = new THREE.Vector3();
scene.add(roadFollowLight);
function positionRoadFollowLight() {
    camera.getWorldDirection(roadFollowLightDirection);
    roadFollowLight.position.copy(camera.position)
        .addScaledVector(roadFollowLightDirection, -6);
}
scene.background = new THREE.Color(0x456177);
scene.fog = new THREE.FogExp2(0x456177, 0.0025);

const roadWorld = createRoadWorld(THREE, scene, camera, controls);
const {
    roadGroup,
    roadStartZ,
    roadEndZ,
    roadLoopDelta,
    roadCenterAtWrapped,
    roadCameraPoseAt,
    roadCameraDefaultPoseAt,
    constrainCameraToRoad,
    keepRoadCameraAboveGround,
    roadCameraMinPolarAngle,
    roadStreamMeshes,
    fogMaterials,
    sceneBackgroundColors,
    ground
} = roadWorld;
let fogEnabled = true;
const applyFogEnabledState = () => roadWorld.applyFogEnabledState(currentScene, fogEnabled);
const updateRoadStream = () => roadWorld.updateRoadStream(
    sceneSpeedMultiplier,
    selectedCameraFov
);

const summerScene = createSummerRoad(THREE, roadWorld);
const {
    trunks,
    crowns,
    leafClusters,
    bushes,
    bushLobesPerBush,
    flowerStems,
    flowerCenters,
    flowerHeads,
    flowerTypeCount,
    clouds
} = summerScene;

const christmasScene = createChristmasRoad(THREE, scene, roadWorld, summerScene);
const {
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
} = christmasScene;

const {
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
    outsideClouds,
    outsideTreeTrunks,
    outsideTreeCrowns,
    outsideSnowBanks,
    outsideSnowPatches,
    setSnowflakeCount: setHamsterSnowflakeCount,
    updateSnowfall: updateHamsterSnowfall
} = createHamsterScene(
    THREE,
    scene,
    christmasStarGeometry,
    roadWorld.seededRandom,
    summerScene,
    snowDriftGeometry
);
const assetTestingScene = createDemoOneAssetGallery(
    THREE,
    scene,
    roadWorld.seededRandom
);
const { group: assetTestingGroup, galleryWidth, galleryHeight } = assetTestingScene;

// Scene switching
let currentScene = 'road';
let hasInitializedScene = false;
const appBasePath = new URL('../', import.meta.url).pathname.replace(/\/+$/, '');
const appRoutePath = `${appBasePath}/app`;
const sceneDemoIds = {
    road: '01',
    christmas: '02',
    hamster: '03',
    testing: '04'
};
const scenesByDemoId = new Map(
    Object.entries(sceneDemoIds).map(([scene, demoId]) => [demoId, scene])
);
const legacyScenesByPath = new Map([
    ['/d01', 'road'],
    ['/d02', 'christmas'],
    ['/d03', 'hamster'],
    ['/d04', 'testing']
]);
function sceneFromLocation(location, defaultDemo) {
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    const appPath = appBasePath && (
        normalizedPath === appBasePath || normalizedPath.startsWith(`${appBasePath}/`)
    )
        ? normalizedPath.slice(appBasePath.length) || '/'
        : normalizedPath;
    const legacyScene = legacyScenesByPath.get(appPath);
    if (legacyScene !== undefined) return legacyScene;
    const demoId = new URLSearchParams(location.search).get('demo');
    return scenesByDemoId.get(demoId) ?? scenesByDemoId.get(defaultDemo) ?? 'road';
}
function sceneUrl(name) {
    const params = new URLSearchParams([['demo', sceneDemoIds[name]]]);
    for (const [key, value] of new URLSearchParams(window.location.search)) {
        if (key !== 'demo') params.append(key, value);
    }
    return `${appRoutePath}?${params.toString()}${window.location.hash}`;
}
const sceneDescriptionKeys = {
    road: 'scene.road',
    christmas: 'scene.christmas',
    hamster: 'scene.hamster',
    testing: 'scene.testing'
};
function configureHamsterCamera() {
    const portrait = window.innerWidth / window.innerHeight < 1;
    camera.fov = selectedCameraFov;
    camera.updateProjectionMatrix();
    camera.position.set(0, portrait ? 7.2 : 5.2, portrait ? 15.5 : 10.5);
    controls.target.set(0, 4.2, 0);
    controls.minAzimuthAngle = -Math.PI / 4;
    controls.maxAzimuthAngle = Math.PI / 4;
    controls.enableZoom = false;
    camera.lookAt(controls.target);
    controls.update();
    hamsterCameraHomePosition.copy(camera.position);
    hamsterCameraHomeTarget.copy(controls.target);
    manualCameraInput = false;
    lastManualCameraInput = performance.now();
}
function configureAssetTestingCamera() {
    const verticalPadding = 2;
    const halfFovTangent = Math.tan(THREE.MathUtils.degToRad(selectedCameraFov / 2));
    const verticalDistance = (galleryHeight + verticalPadding) / (2 * halfFovTangent);
    const horizontalDistance = (galleryWidth + 4) / (2 * halfFovTangent * camera.aspect);
    const distance = Math.max(verticalDistance, horizontalDistance);
    controls.target.set(0, galleryHeight / 2, 0);
    camera.position.set(0, controls.target.y + distance * 0.08, distance);
    controls.minAzimuthAngle = -THREE.MathUtils.degToRad(80);
    controls.maxAzimuthAngle = THREE.MathUtils.degToRad(80);
    controls.minPolarAngle = roadCameraMinPolarAngle;
    controls.maxPolarAngle = Math.PI / 2 + THREE.MathUtils.degToRad(4);
    controls.maxDistance = Math.max(15, distance + 2);
    camera.far = Math.max(250, distance + 100);
    camera.fov = selectedCameraFov;
    camera.updateProjectionMatrix();
    camera.lookAt(controls.target);
    controls.update();
}
function setScene(name, updateUrl = true, replaceUrl = false) {
    const shouldNudgePanHint = !hasInitializedScene || name !== currentScene;
    currentScene = name;
    manualCameraInput = false;
    lastManualCameraInput = performance.now();
    document.getElementById('scene-description').textContent =
        translate(sceneDescriptionKeys[name]);
    document.querySelector('.interface').classList.toggle(
        'christmas-theme',
        name === 'christmas' || name === 'hamster'
    );
    document.querySelectorAll('[data-scene]').forEach(button => {
        button.classList.toggle( 'active', button.dataset.scene === name );
    });
    roadGroup.visible = name === 'road';
    christmasGroup.visible = name === 'christmas';
    hamsterGroup.visible = name === 'hamster';
    assetTestingGroup.visible = name === 'testing';
    const backgroundColor = sceneBackgroundColors[name];
    const fogColor = new THREE.Color(backgroundColor);
    scene.background = fogColor;
    applyFogEnabledState();
    const isHamster = name === 'hamster';
    const isAssetTesting = name === 'testing';
    const isChristmasRoad = name === 'christmas';
    ambientLight.intensity = isHamster ? 0.1 : 0.72;
    ambientLight.visible = !isChristmasRoad;
    sunLight.visible = !isHamster && !isChristmasRoad;
    sunLight.castShadow = !isHamster && !isChristmasRoad && renderer.shadowMap.enabled;
    purpleLight.visible = !isHamster && !isAssetTesting && !isChristmasRoad;
    goldLight.visible = !isHamster && !isAssetTesting && !isChristmasRoad;
    blueLight.visible = !isHamster && !isAssetTesting && !isChristmasRoad;
    roadFollowLight.visible = isChristmasRoad;
    controls.enabled = true;
    controls.enableZoom = false;
    if (isHamster) {
        controls.maxDistance = 15;
        camera.far = 250;
        controls.minPolarAngle = roadCameraMinPolarAngle;
        controls.maxPolarAngle = Math.PI / 2 + THREE.MathUtils.degToRad(4);
        configureHamsterCamera();
        if (sceneSpeedMultiplier === 1 || sceneSpeedMultiplier === 2) scheduleHamsterBlink(true);
        positionSunLight(controls.target, 8, 3, 3);
    } else if (isAssetTesting) {
        configureAssetTestingCamera();
        positionSunLight(controls.target, 18, 12, 14);
    } else {
        controls.maxDistance = 15;
        controls.minAzimuthAngle = -THREE.MathUtils.degToRad(80);
        controls.maxAzimuthAngle = THREE.MathUtils.degToRad(80);
        camera.far = 250;
        camera.fov = selectedCameraFov;
        camera.updateProjectionMatrix();
        roadWorld.roadCameraZ = 60;
        updateRoadStream();
        controls.minPolarAngle = roadCameraMinPolarAngle;
        const cameraPose = roadCameraPoseAt(roadWorld.roadCameraZ);
        constrainCameraToRoad(
            cameraPose.cameraPosition,
            cameraPose.targetPosition
        );
        const defaultPose = roadCameraDefaultPoseAt(roadWorld.roadCameraZ);
        camera.position.copy(defaultPose.cameraPosition);
        controls.target.copy(defaultPose.targetPosition);
        controls.update();
    }
    if (isChristmasRoad) positionRoadFollowLight();
    if (shouldNudgePanHint) nudgePanHintArrow();
    hasInitializedScene = true;
    if (updateUrl && (
        window.location.pathname !== appRoutePath
        || new URLSearchParams(window.location.search).get('demo') !== sceneDemoIds[name]
    )) {
        if (replaceUrl) {
            window.history.replaceState(
                { scene: name },
                '',
                sceneUrl(name)
            );
        } else {
            window.history.pushState(
                { scene: name },
                '',
                sceneUrl(name)
            );
        }
    }
}
document.querySelectorAll('[data-scene]').forEach(button => { button.addEventListener('click', () => { 
        setScene(button.dataset.scene);
    });
});
window.addEventListener('popstate', () => {
    applyGraphicsSettingsFromUrl();
    setTargetFps(fpsTargetSelect.value);
    setScene(sceneFromLocation(window.location), false);
});
const menuToggle = document.getElementById('menu-toggle');
const settingsOverlay = document.getElementById('settings-overlay');
const fogModeSettings = new Map([
    ['off', { sampleCount: 0, fineDetailStrength: 0.04, microDetailStrength: 0.0 }],
    ['on', { sampleCount: 24, fineDetailStrength: 0.52, microDetailStrength: 0.16 }]
]);
function setFogMode(mode) {
    const settings = fogModeSettings.get(mode);
    if (settings === undefined) throw new RangeError(`Unknown fog mode: ${mode}`);
    fogEnabled = mode !== 'off';
    fogMaterials.forEach(material => {
        material.uniforms.sampleCount.value = settings.sampleCount;
        material.uniforms.fineDetailStrength.value = settings.fineDetailStrength;
        material.uniforms.microDetailStrength.value = settings.microDetailStrength;
    });
    applyFogEnabledState();
}
scene.traverse(object => {
    if (!object.isMesh) return;
    object.receiveShadow = true;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    object.castShadow = materials.some(material => (
        material && !material.transparent && material.opacity > 0
    ));
});
clouds.forEach(cloud => {
    cloud.castShadow = false;
});
christmasStars.castShadow = false;
christmasStars.receiveShadow = false;
christmasStarCores.castShadow = false;
christmasStarCores.receiveShadow = false;
christmasSkyStars.castShadow = false;
christmasSkyStars.receiveShadow = false;
christmasSkyGlows.castShadow = false;
christmasSkyGlows.receiveShadow = false;
ground.castShadow = false;
christmasGround.castShadow = false;
roadStreamMeshes.forEach(({ mesh, key }) => {
    if (key === 'road' || key === 'shoulderLeft' || key === 'shoulderRight') {
        mesh.castShadow = false;
        mesh.receiveShadow = false;
    }
});
const lightingQualitySettings = new Map([
    ['low', { shadowsEnabled: false, shadowMapSize: 512 }],
    ['medium', { shadowsEnabled: true, shadowMapSize: 1024 }],
    ['high', { shadowsEnabled: true, shadowMapSize: 2048 }]
]);
const lightingQualitySelect = document.getElementById('lighting-quality');
function setLightingQuality(quality) {
    const settings = lightingQualitySettings.get(quality);
    if (settings === undefined) throw new RangeError(`Unknown lighting quality: ${quality}`);
    renderer.shadowMap.enabled = settings.shadowsEnabled;
    const isChristmasRoad = currentScene === 'christmas';
    sunLight.visible = currentScene !== 'hamster' && !isChristmasRoad;
    sunLight.castShadow = settings.shadowsEnabled
        && currentScene !== 'hamster'
        && !isChristmasRoad;
    sunLight.intensity = 2.5;
    ambientLight.intensity = currentScene === 'hamster' ? 0.1 : 0.72;
    ambientLight.visible = !isChristmasRoad;
    if (sunLight.shadow.map !== null) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
    }
    sunLight.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize);
}
const sceneSpeedSelect = document.getElementById('scene-speed');
const sceneSpeedMultipliers = new Map([
    ['1', 1],
    ['2', 2],
    ['4', 4]
]);
let sceneSpeedMultiplier = 1;
function setSceneSpeed(value) {
    const multiplier = sceneSpeedMultipliers.get(value);
    if (multiplier === undefined) throw new RangeError(`Unknown scene speed: ${value}`);
    sceneSpeedMultiplier = multiplier;
    setHamsterExpression(multiplier);
    updateRoadStream();
}
sceneSpeedSelect.addEventListener('change', () => {
    setSceneSpeed(sceneSpeedSelect.value);
    updateGraphicsSettingsUrl();
});
setSceneSpeed(sceneSpeedSelect.value);
const graphicsDetailLevels = new Map([
    ['low', { summerTrees: 650, bushes: 120, flowers: 360, clouds: 90, christmasTrees: 450, presents: 48, candyCanes: 18, snowmen: 8, stars: 90, snowflakes: 180, outsideClouds: 90, outsideTrees: 60, outsideSnowBanks: 450, outsideSnowPatches: 844, outsideSnowflakes: 1080, roomPresents: 12 }],
    ['medium', { summerTrees: 700, bushes: 150, flowers: 480, clouds: 120, christmasTrees: 510, presents: 72, candyCanes: 18, snowmen: 12, stars: 200, snowflakes: 600, outsideClouds: 180, outsideTrees: 125, outsideSnowBanks: 900, outsideSnowPatches: 1688, outsideSnowflakes: 3600, roomPresents: 20 }],
    ['high', { summerTrees: 2280, bushes: 400, flowers: 1800, clouds: 180, christmasTrees: 1660, presents: 240, candyCanes: 60, snowmen: 24, stars: 420, snowflakes: 1400, outsideClouds: 270, outsideTrees: 190, outsideSnowBanks: 1350, outsideSnowPatches: 2531, outsideSnowflakes: 8400, roomPresents: 126 }],
    ['insane', { summerTrees: 2280, bushes: 400, flowers: 1800, clouds: 180, christmasTrees: 1660, presents: 240, candyCanes: 60, snowmen: 60, stars: 900, snowflakes: 2400, outsideClouds: 360, outsideTrees: 245, outsideSnowBanks: 1800, outsideSnowPatches: 3375, outsideSnowflakes: 14400, roomPresents: 182 }]
]);
const graphicsDetailMeshes = [
    trunks, crowns, leafClusters, bushes, flowerStems, flowerCenters, ...clouds,
    ...flowerHeads, christmasTrunks, christmasCrowns, christmasStars, christmasStarCores, ornaments,
    presentBoxes, presentLids, presentRibbonX, presentRibbonZ, presentBows,
    ...outsideClouds,
    outsideTreeTrunks, outsideTreeCrowns, outsideSnowBanks, outsideSnowPatches,
    candyPoles, candyStripes, candyHooks, snowmanMeshes.snowmen,
    snowmanMeshes.snowmanHeads, snowmanMeshes.snowmanNoses,
    snowmanMeshes.snowmanEyes, snowmanMeshes.snowmanScarves,
    christmasSkyStars, christmasSkyGlows, roomPresentBoxes, roomPresentLids,
    roomPresentRibbonX, roomPresentRibbonZ, roomPresentBows
];
graphicsDetailMeshes.forEach(mesh => mesh.computeBoundingSphere());
const setDetailInstanceCount = createDetailInstanceCountSetter(graphicsDetailMeshes);
function setGraphicsDetail(level) {
    const settings = graphicsDetailLevels.get(level);
    if (settings === undefined) throw new RangeError(`Unknown graphics detail level: ${level}`);
    setDetailInstanceCount(trunks, settings.summerTrees);
    setDetailInstanceCount(crowns, settings.summerTrees * 3);
    setDetailInstanceCount(leafClusters, Math.ceil(settings.summerTrees / 3) * 3);
    setDetailInstanceCount(bushes, settings.bushes * bushLobesPerBush);
    setDetailInstanceCount(flowerStems, settings.flowers);
    setDetailInstanceCount(flowerCenters, settings.flowers);
    clouds.forEach((cloud, shape) => {
        const cloudCount = Math.max(
            0,
            Math.ceil((settings.clouds - shape) / clouds.length)
        );
        setDetailInstanceCount(cloud, cloudCount);
    });
    const flowerPairs = Math.floor(settings.flowers / 2);
    const basePairsPerType = Math.floor(flowerPairs / flowerTypeCount);
    const extraPairTypes = flowerPairs % flowerTypeCount;
    flowerHeads.forEach((mesh, type) => {
        const pairCount = basePairsPerType + Number(type < extraPairTypes);
        setDetailInstanceCount(mesh, pairCount * 2);
    });
    setDetailInstanceCount(christmasTrunks, settings.christmasTrees);
    setDetailInstanceCount(
        christmasCrowns,
        christmasCrownPrefixCounts[settings.christmasTrees]
    );
    setDetailInstanceCount(christmasStars, settings.christmasTrees);
    setDetailInstanceCount(christmasStarCores, settings.christmasTrees);
    setDetailInstanceCount(ornaments, settings.christmasTrees * ornamentHeights.length);
    [presentBoxes, presentLids, presentRibbonX, presentRibbonZ, presentBows].forEach(
        mesh => setDetailInstanceCount(mesh, settings.presents)
    );
    setDetailInstanceCount(candyPoles, settings.candyCanes);
    setDetailInstanceCount(candyStripes, settings.candyCanes * 3);
    setDetailInstanceCount(candyHooks, settings.candyCanes);
    setDetailInstanceCount(christmasSkyStars, settings.stars);
    setDetailInstanceCount(christmasSkyGlows, settings.stars);
    setSnowflakeCount(settings.snowflakes);
    setHamsterSnowflakeCount(settings.outsideSnowflakes);
    outsideClouds.forEach(cloud => {
        setDetailInstanceCount(cloud, settings.outsideClouds / outsideClouds.length);
    });
    setDetailInstanceCount(outsideTreeTrunks, settings.outsideTrees);
    setDetailInstanceCount(outsideTreeCrowns, settings.outsideTrees * 3);
    setDetailInstanceCount(outsideSnowBanks, settings.outsideSnowBanks);
    setDetailInstanceCount(outsideSnowPatches, settings.outsideSnowPatches);
    [roomPresentBoxes, roomPresentLids, roomPresentRibbonX, roomPresentRibbonZ, roomPresentBows]
        .forEach(mesh => setDetailInstanceCount(mesh, settings.roomPresents));
    [
        snowmanMeshes.snowmen,
        snowmanMeshes.snowmanHeads,
        snowmanMeshes.snowmanNoses,
        snowmanMeshes.snowmanScarves
    ].forEach(
        mesh => setDetailInstanceCount(mesh, settings.snowmen)
    );
    setDetailInstanceCount(snowmanMeshes.snowmanEyes, settings.snowmen * 2);
    setFogMode(level === 'low' ? 'off' : 'on');
}
const graphicsDetailSelect = document.getElementById('graphics-detail');
const cameraFovSelect = document.getElementById('camera-fov');
const fpsTargetSelect = document.getElementById('fps-target');
const supportedFpsTargets = new Set(['15', '30', '60']);
function updateGraphicsSettingsUrl() {
    const params = new URLSearchParams(window.location.search);
    params.set('lighting', lightingQualitySelect.value);
    params.set('detail', graphicsDetailSelect.value);
    params.set('speed', `${sceneSpeedSelect.value}x`);
    params.set('fov', cameraFovSelect.value);
    params.set('fps', fpsTargetSelect.value);
    window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}?${params.toString()}${window.location.hash}`
    );
}
function applyGraphicsSettingsFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const lighting = params.get('lighting');
    const detail = params.get('detail');
    const speed = params.get('speed')?.replace(/x$/, '') ?? '1';
    const fov = params.get('fov');
    const fps = params.get('fps');
    lightingQualitySelect.value = lightingQualitySettings.has(lighting)
        ? lighting
        : defaultSettings.lighting;
    graphicsDetailSelect.value = graphicsDetailLevels.has(detail)
        ? detail
        : defaultSettings.detail;
    sceneSpeedSelect.value = sceneSpeedMultipliers.has(speed)
        ? speed
        : defaultSettings.speed;
    cameraFovSelect.value = supportedCameraFovs.has(fov)
        ? fov
        : defaultSettings.fov;
    fpsTargetSelect.value = supportedFpsTargets.has(fps)
        ? fps
        : defaultSettings.fps;
    setLightingQuality(lightingQualitySelect.value);
    setGraphicsDetail(graphicsDetailSelect.value);
    setSceneSpeed(sceneSpeedSelect.value);
    setCameraFov(cameraFovSelect.value);
    updateGraphicsSettingsUrl();
}
lightingQualitySelect.addEventListener('change', () => {
    setLightingQuality(lightingQualitySelect.value);
    updateGraphicsSettingsUrl();
});
graphicsDetailSelect.addEventListener('change', () => {
    setGraphicsDetail(graphicsDetailSelect.value);
    updateGraphicsSettingsUrl();
});
cameraFovSelect.addEventListener('change', () => {
    setCameraFov(cameraFovSelect.value);
    updateGraphicsSettingsUrl();
});
applyGraphicsSettingsFromUrl();
function openSettings() {
    settingsOverlay.hidden = false;
    settingsOverlay.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    settingsOverlay.querySelector('select').focus();
}
function closeSettings() {
    settingsOverlay.hidden = true;
    settingsOverlay.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
}
menuToggle.addEventListener('click', openSettings);
document.getElementById('settings-close').addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', event => {
    if (event.target === settingsOverlay) closeSettings();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !settingsOverlay.hidden) closeSettings();
});
// Animation
const clock = new THREE.Clock();
const returnCameraPosition = new THREE.Vector3();
const returnTargetPosition = new THREE.Vector3();
let targetFps = 60;
let targetFrameDuration = 1000 / targetFps;
const fpsCounter = document.getElementById('fps-counter');
let lastFrameTime = 0;
let fpsMeasureStart = performance.now();
let fpsFrameCount = 0;
let hasRenderedInitialFrame = false;
function setTargetFps(value) {
    const nextTarget = Number(value);
    if (![15, 30, 60, 120].includes(nextTarget)) {
        throw new RangeError(`Unsupported FPS target: ${value}`);
    }
    targetFps = nextTarget;
    targetFrameDuration = 1000 / targetFps;
    lastFrameTime = performance.now() - targetFrameDuration;
    fpsMeasureStart = performance.now();
    fpsFrameCount = 0;
    fpsCounter.textContent = translate('fps.initial', { target: targetFps });
}
fpsTargetSelect.addEventListener('change', () => {
    setTargetFps(fpsTargetSelect.value);
    updateGraphicsSettingsUrl();
});
setTargetFps(fpsTargetSelect.value);
fpsCounter.textContent = translate('fps.initial', { target: targetFps });
window.addEventListener('translationchange', () => {
    document.getElementById('scene-description').textContent =
        translate(sceneDescriptionKeys[currentScene]);
    fpsCounter.textContent = translate('fps.initial', { target: targetFps });
});
function renderAndMeasure(timestamp) {
    renderer.render(scene, camera);
    if (!hasRenderedInitialFrame) {
        hasRenderedInitialFrame = true;
        document.getElementById('loading').classList.add('hidden');
    }
    fpsFrameCount++;
    const fpsElapsed = timestamp - fpsMeasureStart;
    if (fpsElapsed >= 500) {
        fpsCounter.textContent = translate('fps.counter', {
            actual: Math.round(fpsFrameCount * 1000 / fpsElapsed),
            target: targetFps
        });
        fpsFrameCount = 0;
        fpsMeasureStart = timestamp;
    }
}
function animate(timestamp) {
    requestAnimationFrame(animate);
    const elapsedSinceFrame = timestamp - lastFrameTime;
    if (elapsedSinceFrame < targetFrameDuration - 0.5) return;
    lastFrameTime = timestamp - (elapsedSinceFrame % targetFrameDuration);
    const delta = clock.getDelta();
    const t = clock.elapsedTime;
    if (currentScene === 'hamster') {
        updateHamsterBlink(timestamp, sceneSpeedMultiplier);
        updateHamsterSweat(t, sceneSpeedMultiplier);
        updateHamsterRun(t, sceneSpeedMultiplier);
        if (!manualCameraInput && performance.now() - lastManualCameraInput >= 3000) {
            const returnBlend = 1 - Math.exp(-1.8 * delta);
            camera.position.lerp(hamsterCameraHomePosition, returnBlend);
            controls.target.lerp(hamsterCameraHomeTarget, returnBlend);
        }
        controls.update();
        updateHamsterSnowfall(delta, t);
        renderAndMeasure(timestamp);
        return;
    }
    if (currentScene === 'testing') {
        controls.update();
        renderAndMeasure(timestamp);
        return;
    }
    const previousCameraPose = roadCameraPoseAt(roadWorld.roadCameraZ);
    roadWorld.roadCameraZ -= 14 * delta * sceneSpeedMultiplier;
    if (roadWorld.roadCameraZ < roadStartZ) {
        const wraps = Math.ceil((roadStartZ - roadWorld.roadCameraZ) / (roadEndZ - roadStartZ));
        roadWorld.roadCameraZ += wraps * (roadEndZ - roadStartZ);
        const shift = roadLoopDelta.clone().multiplyScalar(-wraps);
        [roadGroup, christmasGroup].forEach(group => group.position.add(shift));
        camera.position.add(shift);
        controls.target.add(shift);
        previousCameraPose.cameraPosition.add(shift);
        previousCameraPose.targetPosition.add(shift);
        purpleLight.position.add(shift);
        goldLight.position.add(shift);
        blueLight.position.add(shift);
    }
    updateRoadStream();
    const cameraCenter = roadCenterAtWrapped(roadWorld.roadCameraZ);
    if (currentScene === 'road') positionSunLight(cameraCenter);
    const cameraPose = roadCameraPoseAt(roadWorld.roadCameraZ);
    constrainCameraToRoad(cameraPose.cameraPosition, cameraPose.targetPosition);
    camera.position.x += cameraPose.cameraPosition.x - previousCameraPose.cameraPosition.x;
    camera.position.y += cameraPose.cameraPosition.y - previousCameraPose.cameraPosition.y;
    camera.position.z += cameraPose.cameraPosition.z - previousCameraPose.cameraPosition.z;
    controls.target.x += cameraPose.targetPosition.x - previousCameraPose.targetPosition.x;
    controls.target.y += cameraPose.targetPosition.y - previousCameraPose.targetPosition.y;
    controls.target.z += cameraPose.targetPosition.z - previousCameraPose.targetPosition.z;
    if (!manualCameraInput && performance.now() - lastManualCameraInput >= 3000) {
        const returnBlend = 1 - Math.exp(-1.8 * delta);
        const defaultPose = roadCameraDefaultPoseAt(roadWorld.roadCameraZ);
        returnCameraPosition.copy(defaultPose.cameraPosition);
        returnTargetPosition.copy(defaultPose.targetPosition);
        camera.position.lerp(returnCameraPosition, returnBlend);
        controls.target.lerp(returnTargetPosition, returnBlend);
    }
    if (currentScene === 'road') {
        purpleLight.position.set(
            cameraCenter.x + Math.sin(t * 0.5) * 4,
            cameraCenter.y + 5,
            cameraCenter.z + 4
        );
        goldLight.position.set(
            cameraCenter.x + Math.cos(t * 0.3) * 4,
            cameraCenter.y + 2,
            cameraCenter.z + 3
        );
        blueLight.position.set(cameraCenter.x, cameraCenter.y + 7, cameraCenter.z - 5);
    }
    controls.update();
    keepRoadCameraAboveGround();
    if (currentScene === 'christmas') positionRoadFollowLight();
    if (currentScene === 'christmas') updateChristmasSnowfall(t, camera.position);
    renderAndMeasure(timestamp);
}
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    if (currentScene === 'hamster') configureHamsterCamera();
    else if (currentScene === 'testing') configureAssetTestingCamera();
    else {
        camera.fov = selectedCameraFov;
        camera.updateProjectionMatrix();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
});
setScene(sceneFromLocation(window.location, defaultSettings.demo), true, true);
requestAnimationFrame(animate);
} catch (error) {
    console.error(error); document.getElementById('loading').classList.add('hidden'); 
    document.getElementById('error').style.display = 'grid';
}
