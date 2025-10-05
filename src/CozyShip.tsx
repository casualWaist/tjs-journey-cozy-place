import * as THREE from 'three'
import { useGLTF, Html } from '@react-three/drei'
import type {GLTF} from 'three-stdlib'
import type {JSX} from "react"
import Aliens from './Aliens'
import Planet from "./Planet.tsx"

type GLTFResult = GLTF & {
    nodes: {
        Couple: THREE.Mesh
        Planet: THREE.Mesh
        Ship: THREE.Mesh
        Cube: THREE.Mesh
        Cube001: THREE.Mesh
        Cube002: THREE.Mesh
    }
    materials: {
        Couple: THREE.MeshStandardMaterial
        Planet: THREE.MeshStandardMaterial
    }
}

export function CozyShip(props: JSX.IntrinsicElements['group']) {
    const { nodes } = useGLTF('/CozyShip.glb') as unknown as GLTFResult

    return (
        <group {...props} dispose={null}>
            <Html
                position={[0.687, 0.203, -6.853]}
                transform
                zIndexRange={[-1, 0]}
                scale={0.5}
            >
                <Planet />
            </Html>
            <Html
                position={[-0.382, 0, 0]}
                transform
                scale={0.08}
            >
                <Aliens />
            </Html>
            {/*<mesh geometry={nodes.Planet.geometry} material={materials.Planet} position={[0.687, 0.203, -6.853]} rotation={[Math.PI / 2, 0, 0]} scale={5.677} />*/}
            <mesh geometry={nodes.Ship.geometry} material={nodes.Ship.material} rotation={[0, -0.321, 0]} scale={5.939} />
            <mesh geometry={nodes.Cube.geometry} material={nodes.Cube.material} position={[2.749, -0.616, 0]} rotation={[0, -0.321, 0]} />
            <mesh geometry={nodes.Cube001.geometry} material={nodes.Cube001.material} position={[-2.294, 0.841, -1.842]} rotation={[0, -0.321, 0]} />
            <mesh geometry={nodes.Cube002.geometry} material={nodes.Cube002.material} position={[-1.041, -1.706, 1.65]} rotation={[0, -0.321, 0]} />
        </group>
    )
}

useGLTF.preload('/CozyShip.glb')
