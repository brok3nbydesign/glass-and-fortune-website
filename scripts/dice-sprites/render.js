/* Draws the game's own glass die in each colour and with each number up.
   Used by scripts/render-dice.mjs; not part of the website itself. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const SIZE = 320;
const gl = new THREE.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true});
gl.setSize(SIZE, SIZE);
gl.toneMapping = THREE.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.25;
gl.setClearColor(0x000000, 0);
document.body.append(gl.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.9;
const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
camera.position.set(0, 5.1, 3.7);
camera.lookAt(0, -0.04, 0);
const key = new THREE.DirectionalLight('#ffd9a8', 2.6); key.position.set(-3, 6, 3); scene.add(key);
const rim = new THREE.DirectionalLight('#9fb6ff', 1.4); rim.position.set(3, 3, -5); scene.add(rim);
scene.add(new THREE.AmbientLight('#ffe6c8', 0.35));

const gltf = await new GLTFLoader().loadAsync('/public/models/glass_die.glb');
const model = gltf.scene;
model.scale.setScalar(0.72);
model.updateMatrixWorld(true);
const up = {};
for (let v = 1; v <= 6; v++) up[v] = new THREE.Vector3().setFromMatrixPosition(model.getObjectByName('Face_' + v).matrixWorld).normalize();
const bodies = [];
model.traverse(o => { if (o.isMesh && /GlassBody/i.test(o.material?.name || o.name)) bodies.push(o); });
const pivot = new THREE.Group();
pivot.add(model);
scene.add(pivot);

const FELT = new THREE.Color('#050a18');
const MASK = new THREE.MeshBasicMaterial({color: '#fff'});
const out = Object.assign(document.createElement('canvas'), {width: SIZE, height: SIZE});

window.draw = (tint, dye, value) => {
  const glass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(tint).lerp(new THREE.Color(dye), 0.8), transmission: 0.9, thickness: 1.8, attenuationDistance: 0.8, attenuationColor: new THREE.Color(dye),
    roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.05, ior: 1.5, envMapIntensity: 1.6,
    emissive: new THREE.Color(dye), emissiveIntensity: 0.14,
  });
  for (const b of bodies) b.material = glass;
  model.quaternion.setFromUnitVectors(up[value], new THREE.Vector3(0, 1, 0));
  pivot.rotation.y = -0.16;
  /* Glass is drawn over the felt it will sit on, then cut out with the
     die's own outline: see-through edges would wash the colour out. */
  scene.background = FELT;
  scene.overrideMaterial = null;
  gl.render(scene, camera);
  const g = out.getContext('2d');
  g.globalCompositeOperation = 'copy';
  g.drawImage(gl.domElement, 0, 0);
  scene.background = null;
  scene.overrideMaterial = MASK;
  gl.render(scene, camera);
  g.globalCompositeOperation = 'destination-in';
  g.drawImage(gl.domElement, 0, 0);
  return out.toDataURL('image/png');
};
window.ready = true;
