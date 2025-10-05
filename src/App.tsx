import { Canvas } from '@react-three/fiber'
import { CozyShip } from './CozyShip'

function App() {
    return (
        <div className="w-screen h-screen overflow-clip">
            {/*<div className="absolute w-full h-full">
                <div
                    style={{
                        position: 'relative',
                        left: `${25 * (window.innerWidth / window.innerHeight) * (window.innerHeight/800)}vw`,
                        width: '65vh',
                        top: '15vh',
                        aspectRatio: '1 / 1',
                    }}>
                    <Planet/>
                </div>
            </div>*/}
            <Canvas camera={{ position: [0, 0, 7], fov: 40 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <CozyShip />
            </Canvas>
        </div>
    )
}

export default App
