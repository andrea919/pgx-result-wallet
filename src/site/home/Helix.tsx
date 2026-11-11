import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { RUNGS, geneOfRung } from './storyData.ts'

// Where the helix sits in a chapter: position, size, how see-through, and its lean.
export type HelixPose = { x: number; y: number; scale: number; opacity: number; tilt: number }

type Props = {
  pose: HelixPose
  // Genes whose base pairs light up (0 to 5, in the order of genes.json).
  lit: number[]
  // How far the page has scrolled through the story, 0 to 1. A ref, so scrolling does not re-render React.
  progress: RefObject<number>
  // Reduced motion: no turning on its own, no easing, no mouse tilt. The finished pose, still.
  still: boolean
  // Called when the browser cannot draw 3D, so the page can show the still picture instead.
  onFail: () => void
}

// Colors from DESIGN.md: pine for the backbones, neutrals for the base pairs.
// A lit gene turns deep pine. No red and no green "good" colors.
const PINE = 0x1e5b45
const PINE_LIGHT = 0x2b6b53
const PINE_DEEP = 0x153f31
const GREY = 0xc9cfcb
const GREY_DARK = 0xb7c0bb
const BEAD = 0xf4f6f3

// The 3D double helix on the home page. Decoration only (aria-hidden): every fact is also in the text.
// It is drawn with plain three.js and loaded only on the home page (see HomeStory.tsx).
function Helix({ pose, lit, progress, still, onFail }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // The latest props, read by the drawing loop on every frame without restarting it.
  const latest = useRef({ pose, lit, still })
  useEffect(() => {
    latest.current = { pose, lit, still }
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch {
      onFail()
      return
    }
    // A pixel ratio above 2 costs a lot and looks the same (.claude/rules/motion.md).
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    // If the device drops the 3D drawing (low memory, a busy GPU), show the still picture instead.
    const onLost = () => onFail()
    canvas.addEventListener('webglcontextlost', onLost)
    // Phones get a lighter helix: fewer pieces along each strand.
    const small = window.innerWidth < 1024

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    // Far enough back that the whole helix fits the stage, with room above and below.
    camera.position.set(0, 0, 19)

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe7e2, 2.4))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6)
    keyLight.position.set(4, 6, 8)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0xcfe3d8, 1.4)
    rimLight.position.set(-6, -2, -4)
    scene.add(rimLight)

    const helix = new THREE.Group()
    scene.add(helix)

    // Every material, so the whole helix can fade together.
    const materials: THREE.MeshPhysicalMaterial[] = []
    const material = (color: number, roughness = 0.32, clearcoat = 0.8) => {
      const m = new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0.05, clearcoat, clearcoatRoughness: 0.25, transparent: true })
      materials.push(m)
      return m
    }

    // A point on one strand. t runs from 0 (bottom) to 1 (top); the second strand is half a turn away.
    const HEIGHT = 8.2
    const RADIUS = 1.45
    const TURNS = 2.3
    const pointAt = (t: number, phase: number) => {
      const angle = t * TURNS * Math.PI * 2 + phase
      return new THREE.Vector3(Math.cos(angle) * RADIUS, (t - 0.5) * HEIGHT, Math.sin(angle) * RADIUS)
    }

    // The two backbones: smooth tubes along each strand.
    for (const [phase, color] of [[0, PINE], [Math.PI, PINE_LIGHT]] as const) {
      const points = Array.from({ length: 161 }, (_, i) => pointAt(i / 160, phase))
      const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), small ? 200 : 400, 0.2, small ? 14 : 24, false)
      helix.add(new THREE.Mesh(tube, material(color)))
    }

    // The base pairs: two half bars that meet in the middle, with a small round joint there.
    const up = new THREE.Vector3(0, 1, 0)
    const barGeometry = new THREE.CylinderGeometry(0.075, 0.075, 1, 16)
    const jointGeometry = new THREE.SphereGeometry(0.11, 20, 14)
    const rungs: { gene: number; bars: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshPhysicalMaterial>[] }[] = []
    for (let k = 0; k < RUNGS; k++) {
      const t = (k + 0.5) / RUNGS
      const a = pointAt(t, 0)
      const b = pointAt(t, Math.PI)
      const middle = a.clone().add(b).multiplyScalar(0.5)
      const bars = [
        [a, middle, GREY],
        [middle, b, GREY_DARK],
      ].map(([from, to, color]) => {
        const start = from as THREE.Vector3
        const direction = (to as THREE.Vector3).clone().sub(start)
        const bar = new THREE.Mesh(barGeometry, material(color as number, 0.5, 0.3))
        bar.scale.set(1, direction.length(), 1)
        bar.position.copy(start.clone().add(to as THREE.Vector3).multiplyScalar(0.5))
        bar.quaternion.setFromUnitVectors(up, direction.normalize())
        helix.add(bar)
        return bar
      })
      const joint = new THREE.Mesh(jointGeometry, material(BEAD, 0.25))
      joint.position.copy(middle)
      helix.add(joint)
      rungs.push({ gene: geneOfRung(k), bars })
    }

    // The helix eases from where it is toward the chapter's pose.
    const view = { ...latest.current.pose, spin: 0 }
    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - box.left) / box.width - 0.5
      pointer.y = (event.clientY - box.top) / box.height - 0.5
    }
    window.addEventListener('pointermove', onPointerMove)

    // Only draw while the helix is on screen and the tab is visible.
    let onScreen = true
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
    })
    observer.observe(canvas)

    let frame = 0
    let last = performance.now()
    // With reduced motion nothing moves, so the helix is only redrawn when its pose or lit genes change.
    let lastStillKey = ''
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const seconds = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!onScreen || document.hidden) return

      const { pose: goal, lit: litGenes, still: isStill } = latest.current
      if (isStill) {
        const key = `${JSON.stringify(goal)}|${litGenes.join()}|${canvas.clientWidth}x${canvas.clientHeight}`
        if (key === lastStillKey) return
        lastStillKey = key
      } else {
        lastStillKey = ''
      }
      // Ease about 95 percent of the way in half a second; jump straight there with reduced motion.
      const ease = isStill ? 1 : 1 - Math.pow(0.002, seconds)
      view.x += (goal.x - view.x) * ease
      view.y += (goal.y - view.y) * ease
      view.scale += (goal.scale - view.scale) * ease
      view.opacity += (goal.opacity - view.opacity) * ease
      view.tilt += (goal.tilt - view.tilt) * ease
      if (!isStill) view.spin += seconds * 0.22

      // Keep the drawing buffer the same size as the canvas on the page.
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width > 0 && height > 0 && (canvas.width !== Math.round(width * renderer.getPixelRatio()) || canvas.height !== Math.round(height * renderer.getPixelRatio()))) {
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }

      const scrolled = isStill ? 0 : (progress.current ?? 0)
      const tiltX = isStill ? 0 : pointer.y * 0.25
      const tiltY = isStill ? 0 : pointer.x * 0.6
      helix.position.set(view.x, view.y, 0)
      helix.scale.setScalar(view.scale)
      helix.rotation.set(tiltX, view.spin + scrolled * Math.PI * 4 + tiltY, view.tilt)

      for (const rung of rungs) {
        const on = litGenes.includes(rung.gene)
        rung.bars.forEach((bar, half) => {
          bar.material.color.setHex(on ? (half === 0 ? PINE_DEEP : PINE) : half === 0 ? GREY : GREY_DARK)
          bar.scale.x = bar.scale.z = on ? 1.7 : 1
        })
      }
      // See-through only while fading, so the solid helix draws without sorting glitches.
      // Switching "transparent" needs the material rebuilt (needsUpdate), so only do it when it changes.
      const seeThrough = view.opacity < 0.995
      for (const m of materials) {
        m.opacity = view.opacity
        if (m.transparent !== seeThrough) {
          m.transparent = seeThrough
          m.depthWrite = !seeThrough
          m.needsUpdate = true
        }
      }

      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(draw)

    // Clean up when the page is left, so nothing keeps drawing in the background.
    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', onLost)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      barGeometry.dispose()
      jointGeometry.dispose()
      helix.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose()
      })
      for (const m of materials) m.dispose()
      renderer.dispose()
    }
  }, [progress, onFail])

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
}

export default Helix
