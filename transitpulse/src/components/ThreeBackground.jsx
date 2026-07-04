import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Ambient 3D "transit network" background.
 * - A field of stop-nodes connected by route-lines, with small pulses
 *   ("buses") traveling along a subset of routes.
 * - Mouse movement gives the camera a subtle parallax.
 * - Scroll position rotates/dollies the whole network, so it feels like
 *   travelling deeper into the map as the visitor reads down the page.
 * - Respects prefers-reduced-motion, pauses when the tab is hidden, and
 *   scales node/line/pulse counts down on small screens for performance.
 */
export default function ThreeBackground({ scrollRef }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isSmallScreen = window.innerWidth < 700

    const NODE_COUNT = isSmallScreen ? 90 : 240
    const MAX_LINE_DIST = isSmallScreen ? 5.2 : 6.5
    const MAX_LINES = isSmallScreen ? 140 : 320
    const PULSE_COUNT = isSmallScreen ? 12 : 34

    // ---- Scene setup ------------------------------------------------
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    )
    camera.position.set(0, 0, 22)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    const network = new THREE.Group()
    scene.add(network)

    // ---- Nodes (stops) ----------------------------------------------
    const nodePositions = new Float32Array(NODE_COUNT * 3)
    const spread = { x: 26, y: 16, z: 30 }
    for (let i = 0; i < NODE_COUNT; i++) {
      nodePositions[i * 3] = (Math.random() - 0.5) * spread.x * 2
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * spread.y * 2
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * spread.z * 2 - 6
    }

    const nodeGeometry = new THREE.BufferGeometry()
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))

    const nodeMaterial = new THREE.PointsMaterial({
      color: 0x33d6c0,
      size: isSmallScreen ? 0.16 : 0.14,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true
    })
    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial)
    network.add(nodePoints)

    // ---- Lines (routes) — connect nearby nodes in one draw call ----
    const linePositions = []
    const nodeVec = (i) =>
      new THREE.Vector3(
        nodePositions[i * 3],
        nodePositions[i * 3 + 1],
        nodePositions[i * 3 + 2]
      )

    outer: for (let i = 0; i < NODE_COUNT; i++) {
      const a = nodeVec(i)
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (linePositions.length / 6 >= MAX_LINES) break outer
        const b = nodeVec(j)
        if (a.distanceTo(b) < MAX_LINE_DIST) {
          linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z)
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(linePositions), 3)
    )
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x33d6c0,
      transparent: true,
      opacity: 0.14
    })
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial)
    network.add(lineSegments)

    const segmentCount = linePositions.length / 6

    // ---- Pulses (buses travelling along routes) ---------------------
    const pulseGeometry = new THREE.BufferGeometry()
    const pulsePositions = new Float32Array(PULSE_COUNT * 3)
    pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3))
    const pulseMaterial = new THREE.PointsMaterial({
      color: 0xffb92e,
      size: isSmallScreen ? 0.34 : 0.3,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true
    })
    const pulsePoints = new THREE.Points(pulseGeometry, pulseMaterial)
    network.add(pulsePoints)

    const pulses = Array.from({ length: PULSE_COUNT }, () => ({
      segment: segmentCount > 0 ? Math.floor(Math.random() * segmentCount) : 0,
      t: Math.random(),
      speed: 0.15 + Math.random() * 0.25
    }))

    const getSegmentPoints = (segIndex) => {
      const o = segIndex * 6
      return {
        ax: linePositions[o],
        ay: linePositions[o + 1],
        az: linePositions[o + 2],
        bx: linePositions[o + 3],
        by: linePositions[o + 4],
        bz: linePositions[o + 5]
      }
    }

    const updatePulses = (delta) => {
      if (segmentCount === 0) return
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i]
        p.t += delta * p.speed
        if (p.t >= 1) {
          p.t = 0
          p.segment = Math.floor(Math.random() * segmentCount)
        }
        const s = getSegmentPoints(p.segment)
        pulsePositions[i * 3] = s.ax + (s.bx - s.ax) * p.t
        pulsePositions[i * 3 + 1] = s.ay + (s.by - s.ay) * p.t
        pulsePositions[i * 3 + 2] = s.az + (s.bz - s.az) * p.t
      }
      pulseGeometry.attributes.position.needsUpdate = true
    }

    // ---- Interaction state -------------------------------------------
    const mouse = { x: 0, y: 0 }
    const targetRotation = { x: 0, y: 0 }
    const currentRotation = { x: 0, y: 0 }

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1
      targetRotation.y = mouse.x * 0.25
      targetRotation.x = mouse.y * 0.15
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize, { passive: true })

    // ---- Animation loop -----------------------------------------------
    let rafId = null
    let lastTime = performance.now()
    let isVisible = !document.hidden

    const onVisibilityChange = () => {
      isVisible = !document.hidden
      if (isVisible && rafId === null) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(animate)
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    function animate(now) {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const delta = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const scrollProgress = scrollRef?.current ?? 0

      // Camera parallax from mouse (always applied, cheap)
      camera.position.x += (mouse.x * 1.6 - camera.position.x) * 0.04
      camera.position.y += (-mouse.y * 1.0 - camera.position.y) * 0.04
      camera.lookAt(0, 0, -6)

      // Scroll drives a slow dolly + rotation through the network
      network.rotation.y = scrollProgress * Math.PI * 0.6
      network.position.z = scrollProgress * 14

      if (!prefersReducedMotion) {
        currentRotation.x += (targetRotation.x - currentRotation.x) * 0.03
        currentRotation.y += (targetRotation.y - currentRotation.y) * 0.03
        network.rotation.x = currentRotation.x
        nodePoints.rotation.y += delta * 0.015
        updatePulses(delta)
      }

      renderer.render(scene, camera)
    }
    rafId = requestAnimationFrame(animate)

    // ---- Cleanup --------------------------------------------------
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      nodeGeometry.dispose()
      nodeMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      pulseGeometry.dispose()
      pulseMaterial.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [scrollRef])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none'
      }}
    />
  )
}
