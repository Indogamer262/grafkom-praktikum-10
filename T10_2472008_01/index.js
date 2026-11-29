// 2472008 - Christian Anthony Hermawan

// USER
import * as THREE from "three";
import { WireframeGeometry } from "three";

const scene = new THREE.Scene();

// satuan asumsikan dalam meters
const cam = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
cam.position.z = 3;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ===============================================
// 3D Drawing goes here
// ===============================================
// load texture
const loader = new THREE.TextureLoader();
const giziTex = loader.load('img_piramida/gizi.png');
const komposisiTex = loader.load('img_piramida/komposisi.png');
const merekTex = loader.load('img_piramida/merek.png');
const simpanTex = loader.load('img_piramida/simpan.png');

// material for each vertexes
const giziMat = new THREE.MeshBasicMaterial({ map: giziTex });
const komposisiMat = new THREE.MeshBasicMaterial({ map: komposisiTex });
const merekMat = new THREE.MeshBasicMaterial({ map: merekTex });
const simpanMat = new THREE.MeshBasicMaterial({ map: simpanTex });

// geometry piramida
// OTHER - https://threejs.org/docs/#TetrahedronGeometry
const geometry = new THREE.TetrahedronGeometry().toNonIndexed();
// USER
const materials = [giziMat, komposisiMat, merekMat, simpanMat];

// inpt manual UV coordinates with Float32Array
geometry.setAttribute(
    "uv",
    new THREE.BufferAttribute(
        new Float32Array([
            0, 0, 1, 0, 0.5, 1,
            0, 0, 1, 0, 0.5, 1,
            0, 0, 1, 0, 0.5, 1,
            0, 0, 1, 0, 0.5, 1,
        ]),
        2
    )
);

// group each pyramid side
geometry.clearGroups();
geometry.addGroup(0, 3, 0);
geometry.addGroup(3, 3, 1);
geometry.addGroup(6, 3, 2);
geometry.addGroup(9, 3, 3);

// create mesh and add to scene
// OTHER - https://threejs.org/docs/#TetrahedronGeometry
const tetrahedron = new THREE.Mesh(geometry, materials);
scene.add(tetrahedron);

// Animasikan untuk berputar terhadap sumbu Y
// USER
function animate() {
    //circTopMesh.rotation.y += 0.01;
    //circMidMesh.rotation.y += 0.01;
    //circBotMesh.rotation.y += 0.01;
    tetrahedron.rotation.y += 0.01;

    renderer.render(scene, cam);
    requestAnimationFrame(animate);
}
animate();

// rengder it
renderer.render(scene, cam);
