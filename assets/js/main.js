/**
 * triCreazione - Main JavaScript (ES Modules)
 * Three.js r160 via explicit module URLs
 */
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js';
import { STLLoader } from 'https://unpkg.com/three@0.160.0/examples/jsm/loaders/STLLoader.js';

// Mark document as JS-enabled for progressive enhancement CSS
document.documentElement.classList.add('js');

class TriCreazione {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.initSTLViewer();
    }

    setupNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile menu toggle
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupScrollEffects() {
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            this.updateActiveNavLink();
        });

        // Scroll reveal animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    initSTLViewer() {
        const viewerContainer = document.getElementById('stl-viewer');
        if (!viewerContainer) {
            console.error('❌ STL viewer container not found');
            return;
        }

        console.log('🚀 Initializing STL Viewer...');
        console.log('Container size:', viewerContainer.clientWidth, 'x', viewerContainer.clientHeight);

        console.log('✅ THREE.js loaded, version:', THREE.REVISION);

        // Clear container
        viewerContainer.innerHTML = '';

        // Get dimensions
        const width = viewerContainer.clientWidth;
        const height = viewerContainer.clientHeight;

        // Scene setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x334155);

        // Camera setup
        const camera = new THREE.PerspectiveCamera(35, width / height, 1, 500);
        camera.position.set(0, 0, 100);

        // Renderer setup
        const renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: false 
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        viewerContainer.appendChild(renderer.domElement);

        console.log('✅ Renderer created:', width, 'x', height);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.5;
        controls.enableZoom = true;
        controls.minDistance = 30;
        controls.maxDistance = 300;

        console.log('✅ Controls initialized');

        // Lighting setup
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight1.position.set(1, 1, 1);
        scene.add(directionalLight1);

        const directionalLight2 = new THREE.DirectionalLight(0x8b5cf6, 0.5);
        directionalLight2.position.set(-1, 0.5, -1);
        scene.add(directionalLight2);

        const directionalLight3 = new THREE.DirectionalLight(0xec4899, 0.3);
        directionalLight3.position.set(0, -1, 0.5);
        scene.add(directionalLight3);

        console.log('✅ Lights added');

        // Load STL file
        const loader = new STLLoader();
        const stlPath = 'assets/stl/showcase.stl';
        
        console.log('📦 Loading STL from:', stlPath);
        
        loader.load(
            stlPath,
            // Success callback
            function(geometry) {
                console.log('✅ STL loaded successfully!');
                console.log('📊 Vertices:', geometry.attributes.position.count);
                
                // Compute normals for smooth shading
                geometry.computeVertexNormals();
                
                // Get bounding box
                geometry.computeBoundingBox();
                const bbox = geometry.boundingBox;
                const center = new THREE.Vector3();
                bbox.getCenter(center);
                
                // Get size
                const size = new THREE.Vector3();
                bbox.getSize(size);
                
                console.log('📏 Size:', size.x.toFixed(2), 'x', size.y.toFixed(2), 'x', size.z.toFixed(2));
                console.log('📍 Center:', center.x.toFixed(2), center.y.toFixed(2), center.z.toFixed(2));

                // Center geometry at origin
                geometry.translate(-center.x, -center.y, -center.z);

                // Create material
                const material = new THREE.MeshPhongMaterial({
                    color: 0xec4899,        // Pink base
                    emissive: 0x8b5cf6,     // Purple glow
                    emissiveIntensity: 0.15,
                    specular: 0xf59e0b,     // Orange highlights
                    shininess: 100,
                    flatShading: false,
                    side: THREE.DoubleSide
                });

                // Create mesh
                const mesh = new THREE.Mesh(geometry, material);
                
                // Scale to fit (target size ~60 units)
                const maxDim = Math.max(size.x, size.y, size.z);
                const targetSize = 60;
                const scale = targetSize / maxDim;
                mesh.scale.set(scale, scale, scale);
                
                console.log('🔍 Scale factor:', scale.toFixed(3));

                scene.add(mesh);
                console.log('✅ Mesh added to scene');

                // Adjust camera to see the whole model
                const distance = targetSize * 1.8;
                camera.position.set(distance * 0.7, distance * 0.5, distance * 0.7);
                camera.lookAt(0, 0, 0);
                controls.target.set(0, 0, 0);
                controls.update();
                
                console.log('📸 Camera positioned at:', camera.position.x.toFixed(2), camera.position.y.toFixed(2), camera.position.z.toFixed(2));
            },
            // Progress callback
            function(xhr) {
                if (xhr.lengthComputable) {
                    const percentComplete = (xhr.loaded / xhr.total) * 100;
                    console.log('⏳ Loading:', percentComplete.toFixed(0) + '%');
                }
            },
            // Error callback
            function(error) {
                console.error('❌ Error loading STL:', error);
                console.log('🔍 Trying to diagnose the issue...');
                console.log('Path attempted:', stlPath);
                
                // Create placeholder cube
                const geometry = new THREE.BoxGeometry(40, 40, 40);
                const material = new THREE.MeshPhongMaterial({
                    color: 0xec4899,
                    emissive: 0x8b5cf6,
                    emissiveIntensity: 0.15,
                    specular: 0xf59e0b,
                    shininess: 100
                });
                const cube = new THREE.Mesh(geometry, material);
                scene.add(cube);
                
                camera.position.set(70, 50, 70);
                camera.lookAt(0, 0, 0);
                
                console.log('⚠️ Placeholder cube shown instead');
                console.log('💡 Check if showcase.stl exists in:', stlPath);
            }
        );

        // Animation loop
        let animationId;
        function animate() {
            animationId = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }
        animate();

        console.log('✅ Animation started');

        // Handle window resize
        window.addEventListener('resize', onWindowResize, false);

        function onWindowResize() {
            const newWidth = viewerContainer.clientWidth;
            const newHeight = viewerContainer.clientHeight;
            
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(newWidth, newHeight);
            
            console.log('📐 Resized to:', newWidth, 'x', newHeight);
        }

        console.log('🎉 STL Viewer fully initialized!');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.triCreazione = new TriCreazione();
});
