import { Rive } from "@rive-app/webgl2"
import { useEffect, useRef } from "react"

export default function Aliens() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        if (!canvasRef.current) return

        const rive = new Rive({
            canvas: canvasRef.current,
            src: '/alienwatchers.riv',
            stateMachines: 'State Machine 1',
            autoplay: true,
        })

        return () => {
            rive.cleanup()
        }
    }, [])

    return (
        <canvas width={500} height={500} ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    )
}
