// Contact page JS - Mouse track & Three.js 3D
import * as THREE from 'https://cdn.skypack.dev/three@0.158.0';

// Mouse track parallax
document.addEventListener('mousemove', (e) => {
  const { clientX, clientY } = e;
  const { innerWidth: width, innerHeight: height } = window;
  
  // Parallax for contact-info items
  const infoItems = document.querySelectorAll('.contact-info-item');
  infoItems.forEach((item, index) => {
    const speed = 0.02 + (index * 0.01); // Different speeds
    const x = (clientX / width) * speed * 20;
    const y = (clientY / height) * speed * 20;
    item.style.transform = `translate(${x}px, ${y}px) rotateY(${(clientX / width - 0.5) * 10}deg)`;
  });

  // Form field glow based on mouse proximity
  const inputs = document.querySelectorAll('.form-field');
  inputs.forEach(input => {
    const rect = input.getBoundingClientRect();
    const dist = Math.hypot(clientX - (rect.left + rect.width / 2), clientY - (rect.top + rect.height / 2));
    const maxDist = 200;
    const glow = Math.max(0, (maxDist - dist) / maxDist);
    input.style.filter = `drop-shadow(0 0 ${glow * 20}px #00f7ff)`;
  });
});

// Three.js 3D floating orbs
let scene, camera, renderer, orbs = [];

function initThreeJS() {
  // Scene setup
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById('three-canvas').appendChild(renderer.domElement);

  // Create orbs
  for (let i = 0; i < 12; i++) {
    const geometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.5, 32, 32);
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x00f7ff).multiplyScalar(0.3 + Math.random() * 0.5),
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6
    });
    const orb = new THREE.Mesh(geometry, material);
    orb.position.set(
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20
    );
    orb.userData.velocity = {
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.02
    };
    scene.add(orb);
    orbs.push(orb);
  }

  camera.position.z = 10;

  animate();
}

function animate() {
  requestAnimationFrame(animate);

  // Animate orbs
  orbs.forEach(orb => {
    orb.rotation.x += 0.01;
    orb.rotation.y += 0.01;
    orb.position.add(orb.userData.velocity);
    
    // Bounce boundaries
    if (Math.abs(orb.position.x) > 10) orb.userData.velocity.x *= -1;
    if (Math.abs(orb.position.y) > 10) orb.userData.velocity.y *= -1;
    if (Math.abs(orb.position.z) > 10) orb.userData.velocity.z *= -1;
  });

  renderer.render(scene, camera);
}

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// EmailJS form handling (existing)
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  // Loading state
  const btn = this.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  emailjs.sendForm('service_1lx9kuk', 'template_tjuacxf', this).then(() => {
    alert('Message sent!');
    this.reset();
  }, (error) => {
    console.error(error);
    alert('Failed to send');
  }).finally(() => {
    btn.textContent = originalText;
    btn.disabled = false;
  });
});

// Init on load
window.addEventListener('load', () => {
  initThreeJS();
});

