import React, { useRef, useEffect, useState } from 'react'
import { useGameContext } from '../../contexts/GameContext'

function VideoBackground() {
    const videoRef = useRef(null)
    const [isVideoReady, setIsVideoReady] = useState(false)
    const currentProgressRef = useRef(0)
    const animationFrameRef = useRef(null)
    const { flowerProgress, isInteracting, currentVideoPath, setVideoRefForScreenshot } = useGameContext()

    // Синхронізація рефа з пропсом
    useEffect(() => {
        currentProgressRef.current = flowerProgress
    }, [flowerProgress])

    useEffect(() => {
        if (videoRef.current) {
            setVideoRefForScreenshot(videoRef.current)
        }
    }, [setVideoRefForScreenshot, isVideoReady])

    // Завантаження та ініціалізація відео
    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        setIsVideoReady(false)

        const handleLoadedMetadata = () => {
            setIsVideoReady(true)
            if (video.duration) {
                // Тільки при початковому завантаженні ставимо точний час
                video.currentTime = flowerProgress * video.duration
            }
        }

        // Додаткові обробники для надійності
        const handleCanPlay = () => setIsVideoReady(true)

        video.addEventListener('loadedmetadata', handleLoadedMetadata)
        video.addEventListener('canplay', handleCanPlay)

        video.load()

        return () => {
            video.removeEventListener('loadedmetadata', handleLoadedMetadata)
            video.removeEventListener('canplay', handleCanPlay)
        }
    }, [currentVideoPath]) // Прибрали flowerProgress з залежностей тут, щоб не перезавантажувати відео

    // ГОЛОВНИЙ ЛУП СИНХРОНІЗАЦІЇ
    useEffect(() => {
        const video = videoRef.current
        if (!video || !isVideoReady) return

        const monitorPlayback = () => {
            if (!videoRef.current) return

            const video = videoRef.current
            if (!video.duration) {
                animationFrameRef.current = requestAnimationFrame(monitorPlayback)
                return
            }

            const targetTime = currentProgressRef.current * video.duration
            const currentTime = video.currentTime
            const timeDiff = targetTime - currentTime

            // СЦЕНАРІЙ 1: Користувач скробить (рухає повзунок руками)
            // Тут ми мусимо жорстко ставити час, але це нормально, бо це "scrubbing"
            if (isInteracting) {
                if (!video.paused) video.pause()

                // Оновлюємо, тільки якщо різниця помітна (оптимізація)
                if (Math.abs(timeDiff) > 0.05) {
                    video.currentTime = targetTime
                }
                animationFrameRef.current = requestAnimationFrame(monitorPlayback)
                return
            }

            // СЦЕНАРІЙ 2: Автоматичне програвання (flowerProgress росте)

            // Якщо відставання величезне (наприклад, перемикання етапів),
            // робимо "стрибок" (seek), бо чекати довго
            if (Math.abs(timeDiff) > 2.0) {
                video.currentTime = targetTime
            }
            // Якщо ми позаду цілі (треба грати)
            else if (timeDiff > 0.05) { // Поріг 0.05с (50мс)

                // "Розумна" швидкість: якщо сильно відстали - прискорюємось
                if (timeDiff > 0.5) {
                    video.playbackRate = 2.0
                } else {
                    video.playbackRate = 1.0
                }

                if (video.paused) {
                    video.play().catch(() => {})
                }
            }
            // Якщо ми досягли цілі або трохи перегнали
            else {
                // Ставимо на паузу, тільки якщо відео грає
                if (!video.paused) {
                    video.pause()
                    video.playbackRate = 1.0 // Скидаємо швидкість
                }

                // ВАЖЛИВО: Ми НЕ робимо video.currentTime = targetTime тут.
                // Дозволяємо відео зупинитися там, де воно є.
                // Мікро-корекція "назад" викликає тремтіння.
            }

            animationFrameRef.current = requestAnimationFrame(monitorPlayback)
        }

        animationFrameRef.current = requestAnimationFrame(monitorPlayback)

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [isVideoReady, isInteracting]) // Видалено videoRef.current з залежностей

    return (
        <div className="fixed inset-0" style={{ zIndex: -10, width: '100vw', height: '100vh' }}>
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                muted
                playsInline
                preload="auto"
                // Додаємо preserveDrawingBuffer, якщо це WebGL, або просто налаштування для плавності
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            >
                <source src={currentVideoPath} type="video/mp4" />
            </video>

            {/* Loader... */}
            {!isVideoReady && (
                <div className="absolute inset-0 flex items-center justify-center text-white/50">
                    Loading...
                </div>
            )}
        </div>
    )
}

export default VideoBackground