import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
renderer.setClearColor( 'rgb(81, 243, 40)' );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 2, 1 );
const loader = new THREE.TextureLoader();
const Val = loader.load("Val.jpg")
const material = new THREE.MeshBasicMaterial( { map:Val, color: 234 } );
const cube = new THREE.Mesh( geometry, material );

const geometriaCubito1 = new THREE.BoxGeometry(1,2,1);
const materialCubito1 = new THREE.MeshBasicMaterial();
const cubito1 =
new THREE.Mesh( geometriaCubito1, materialCubito1 );
scene.add (cubito1)
cubito1.position.x=0
cubito1.position.y=5

const geometriaCubito2 = new THREE.BoxGeometry(1,0.4,1);
const materialCubito2 = new THREE.MeshBasicMaterial({ color: 'rgb(243, 172, 40)' } );
const cubito2 =
new THREE.Mesh( geometriaCubito2, materialCubito2 );
scene.add (cubito2)
cubito2.position.x=0.6
cubito2.position.y=5

const geometriaCubito3 = new THREE.BoxGeometry(0.4,0.4,0.4);
const materialCubito3 = new THREE.MeshBasicMaterial({ color: 'rgb(0, 0, 0)' } );
const cubito3 =
new THREE.Mesh( geometriaCubito3, materialCubito3 );
scene.add (cubito3)
cubito3.position.x=0.3
cubito3.position.y=5.7
cubito3.position.z=0.4

const geometriaCubito4 = new THREE.BoxGeometry(0.4,0.4,0.4);
const materialCubito4 = new THREE.MeshBasicMaterial({ color: 'rgb(0, 0, 0)' } );
const cubito4 =
new THREE.Mesh( geometriaCubito4, materialCubito4 );
scene.add (cubito4)
cubito4.position.x=0.3
cubito4.position.y=5.7
cubito4.position.z=-0.4

const geometriaCubito5 = new THREE.BoxGeometry(2,1,1);
const materialCubito5 = new THREE.MeshBasicMaterial({ color: 'rgb(252, 252, 252)' } );
const cubito5 =
new THREE.Mesh( geometriaCubito5, materialCubito5 );
scene.add (cubito5)
cubito5.position.x=-0.8
cubito5.position.y=4
cubito5.position.z=0.3

const geometriaCubito5 = new THREE.BoxGeometry(2,1,1);
const materialCubito5 = new THREE.MeshBasicMaterial({ color: 'rgb(252, 252, 252)' } );
const cubito5 =
new THREE.Mesh( geometriaCubito5, materialCubito5 );
scene.add (cubito5)
cubito5.position.x=-0.8
cubito5.position.y=4
cubito5.position.z=0.3



camera.position.z = 7;
camera.position.y = 4;
camera.position.x = 2;
camera.rotation.x = 0.3
camera.rotation.y = 0.3
function animate( time ) {

  cube.rotation.x = time / 2000;
  cube.rotation.y = time / 1000;

  renderer.render( scene, camera );

}