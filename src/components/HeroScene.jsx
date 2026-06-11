import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

/* ================================================================
   ARRAY-01 — precision instrument, not a floating object.
   Instanced tick-mark rings at instrument-dial density, orbital
   ellipse paths with traveling satellites, and a particle core.
   All unlit materials: no env map, no PBR, cheap to render.
   ================================================================ */

const BONE = '#e6e3d8'
const ORANGE = '#ff4f00'

/** Ring of radial tick marks, like the bezel of a measuring instrument. */
function TickRing({ radius, count, tilt = [0, 0, 0], speed = 0.02, accentFrom = -1, accentTo = -1, tickLength = 0.09 }) {
  const ref = useRef()

  const { matrices, colors } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const matrices = []
    const colors = []
    const base = new THREE.Color(BONE)
    const accent = new THREE.Color(ORANGE)
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      dummy.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius)
      dummy.lookAt(0, 0, 0)
      // every 8th tick is a "major" graduation, slightly longer
      const major = i % 8 === 0
      dummy.scale.set(1, 1, major ? 1.9 : 1)
      dummy.updateMatrix()
      matrices.push(dummy.matrix.clone())
      colors.push(i >= accentFrom && i < accentTo ? accent : base)
    }
    return { matrices, colors }
  }, [radius, count, accentFrom, accentTo])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed
  })

  return (
    <group rotation={tilt}>
      <group ref={ref}>
        <instancedMesh
          args={[null, null, count]}
          ref={(mesh) => {
            if (!mesh || mesh.userData.seeded) return
            matrices.forEach((m, i) => {
              mesh.setMatrixAt(i, m)
              mesh.setColorAt(i, colors[i])
            })
            mesh.instanceMatrix.needsUpdate = true
            if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
            mesh.userData.seeded = true
          }}
        >
          <boxGeometry args={[0.008, 0.008, tickLength]} />
          <meshBasicMaterial transparent opacity={0.5} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  )
}

/** Dense particle core — the "intelligence" at the center of the array. */
function Core({ count = 1500 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // bias toward the surface of the sphere for a hollow, structured look
      const r = 0.95 * Math.cbrt(0.4 + 0.6 * Math.random())
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.05
    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.45) * 0.025
    ref.current.scale.setScalar(breathe)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        color="#f0ead8"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

/** Elliptical orbit path with an optional traveling satellite. */
function Orbit({ a, b, tilt = [0, 0, 0], speed = 0.12, phase = 0, satellite = false, satColor = BONE }) {
  const satRef = useRef()

  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, a, b, 0, Math.PI * 2)
    return curve.getPoints(160).map((p) => new THREE.Vector3(p.x, 0, p.y))
  }, [a, b])

  useFrame((state) => {
    if (!satRef.current) return
    const t = state.clock.elapsedTime * speed + phase
    satRef.current.position.set(Math.cos(t) * a, 0, Math.sin(t) * b)
  })

  return (
    <group rotation={tilt}>
      <Line points={points} color={BONE} transparent opacity={0.14} lineWidth={1} />
      {satellite && (
        <group ref={satRef}>
          <mesh>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color={satColor} toneMapped={false} />
          </mesh>
          {/* halo marker ring around the satellite, always camera-facing-ish */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.07, 0.075, 32]} />
            <meshBasicMaterial color={satColor} transparent opacity={0.5} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
        </group>
      )}
    </group>
  )
}

/** Thin vertical axis line through the whole array. */
function Axis() {
  const points = useMemo(() => [new THREE.Vector3(0, -3.2, 0), new THREE.Vector3(0, 3.2, 0)], [])
  return <Line points={points} color={BONE} transparent opacity={0.1} lineWidth={1} />
}

function Rig({ scrollProgress }) {
  const group = useRef()

  useFrame((state, delta) => {
    const p = scrollProgress ? scrollProgress.get() : 0
    const narrow = state.size.width < 900
    if (group.current) {
      const tx = state.pointer.x * 0.12
      const ty = state.pointer.y * 0.08
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, tx, 2, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.12 - ty, 2, delta)
      // keep the array centered and fully framed on narrow viewports
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, narrow ? 0.2 : 1.7, 4, delta)
      const s = narrow ? 0.78 : 1
      group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, s, 4, delta))
    }
    // scroll pulls the camera down and in — a slow crane move, not a zoom
    state.camera.position.z = (narrow ? 8.4 : 7.4) - p * 1.2
    state.camera.position.y = 0.4 - p * 1.6
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group} position={[1.7, 0, 0]}>
      <Core />
      <Axis />
      <TickRing radius={2.0} count={96} tilt={[0.42, 0, 0.1]} speed={0.05} accentFrom={0} accentTo={14} />
      <TickRing radius={2.7} count={144} tilt={[-0.3, 0, -0.22]} speed={-0.03} tickLength={0.07} />
      <TickRing radius={3.4} count={192} tilt={[0.12, 0, 0.5]} speed={0.018} tickLength={0.05} accentFrom={96} accentTo={104} />
      <Orbit a={2.35} b={1.7} tilt={[0.5, 0.3, 0]} speed={0.14} satellite satColor={ORANGE} />
      <Orbit a={3.1} b={2.2} tilt={[-0.35, -0.2, 0.15]} speed={-0.08} phase={2.1} satellite />
      <Orbit a={3.8} b={3.0} tilt={[0.2, 0.6, -0.1]} />
    </group>
  )
}

export default function HeroScene({ scrollProgress }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Rig scrollProgress={scrollProgress} />
      <fog attach="fog" args={['#131512', 9, 15]} />
    </Canvas>
  )
}
