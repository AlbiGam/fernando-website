import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, TouchEvent } from 'react'
import './Gallery.css'

// Full-size photos live in public/gallery, with matching previews in public/gallery/thumbs.
// width and height are the preview's pixel size.
// An item with a video loops a small silent copy from thumbs in the grid, and plays the
// full version with sound in the viewer. Its photo is the poster for both.
type GalleryItem = { file: string; width: number; height: number; alt: string; video?: string }

const photos: GalleryItem[] = [
  {
    file: 'davila-k1.jpg',
    width: 450,
    height: 800,
    alt: 'Video of Fernando racing and winning at K1 Speed',
    video: 'davila-k1.mp4',
  },
  { file: 'img-5667.jpg', width: 640, height: 800, alt: 'Fernando raising one finger in his kart after a K1 Speed win' },
  { file: 'img-5922.jpg', width: 800, height: 533, alt: "Fernando's Mazda race car at speed past red and white barriers" },
  { file: 'img-5511.jpg', width: 640, height: 800, alt: 'Fernando leading a pack of karts through a corner' },
  { file: 'img-5505.jpg', width: 640, height: 800, alt: 'Fernando at speed in kart number 525' },
  { file: 'img-5905.jpg', width: 533, height: 800, alt: 'Close-up of Fernando in his helmet, strapped into the race car' },
  { file: 'img-5680.jpg', width: 640, height: 800, alt: 'Fernando on the top step of the podium' },
  { file: 'img-4823.jpg', width: 800, height: 533, alt: 'Fernando working on kart number 525 in the paddock' },
  { file: 'img-5696.jpg', width: 640, height: 800, alt: 'Fernando from behind in his Davila 25 jersey, holding his helmet and trophy' },
  { file: 'img-5872.jpg', width: 533, height: 800, alt: 'Fernando next to the Mazda race car with his helmet on the roof' },
  { file: 'img-5915.jpg', width: 533, height: 800, alt: "Fernando Davila's red helmet with Fernando in the background" },
  { file: 'x9a5927.jpg', width: 800, height: 533, alt: 'Fernando cornering in a rental kart on an outdoor circuit' },
  { file: 'img-5914.jpg', width: 533, height: 800, alt: 'Fernando in the cockpit of the race car' },
  { file: 'img-5642.jpg', width: 640, height: 800, alt: 'Fernando waiting in his kart before a K1 Speed race' },
  { file: 'img-5502.jpg', width: 800, height: 533, alt: 'Side view of Fernando racing kart number 525' },
  { file: 'img-5879.jpg', width: 533, height: 800, alt: 'Fernando putting on his balaclava beside the race car' },
  { file: 'img-5669.jpg', width: 640, height: 800, alt: 'Fernando driving kart number 5 at K1 Speed' },
  { file: 'x9a6332.jpg', width: 533, height: 800, alt: 'Fernando rounding a long corner in a rental kart' },
  { file: 'img-5776.jpg', width: 800, height: 532, alt: 'The Mazda race car on the straight' },
  { file: 'img-5509.jpg', width: 640, height: 800, alt: 'Fernando battling side by side with another kart' },
  { file: 'img-5660.jpg', width: 640, height: 800, alt: "The back of Fernando's helmet, reading Chase the Red" },
  { file: 'img-5652.jpg', width: 640, height: 800, alt: 'Fernando passing holiday decorations on an indoor kart track' },
  { file: 'img-5305.jpg', width: 800, height: 455, alt: 'Fernando fastening his helmet on the grid' },
  { file: 'img-5860.jpg', width: 533, height: 800, alt: 'Fernando looking down at his helmet' },
  { file: 'x9a6292.jpg', width: 533, height: 800, alt: 'Fernando racing wheel to wheel with another kart' },
  { file: 'img-5639.jpg', width: 640, height: 800, alt: 'Fernando sitting in his kart before an indoor race' },
  { file: 'img-5859.jpg', width: 532, height: 800, alt: 'The Mazda race car taking a corner beside the trees' },
  { file: 'img-5308.jpg', width: 800, height: 554, alt: 'Fernando driving his kart on an open track' },
  { file: 'img-5673.jpg', width: 640, height: 800, alt: 'Fernando driving under the bridge at an indoor kart track' },
  { file: 'img-3067.jpg', width: 663, height: 800, alt: 'Fernando drifting through a corner on an indoor kart track' },
  { file: 'img-5501.jpg', width: 640, height: 800, alt: 'Fernando at speed along the straight in his kart' },
  { file: 'img-5677.jpg', width: 640, height: 800, alt: "Fernando's kart seen through a gap in the track barriers" },
]

// Loads and plays only while on screen. Stays on the poster if the visitor prefers reduced motion.
function VideoPreview({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Browsers can refuse autoplay, for example in low power mode; the poster stays up.
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return <video ref={videoRef} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />
}

export default function Gallery() {
  const baseUrl = import.meta.env.BASE_URL
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const isOpen = activeIndex !== null
  const activePhoto = activeIndex === null ? null : photos[activeIndex]

  useEffect(() => {
    if (!isOpen) return

    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const close = () => dialogRef.current?.close()

  const step = (offset: number) =>
    setActiveIndex((prev) => (prev === null ? prev : (prev + offset + photos.length) % photos.length))

  // Arrow keys and drags on the video belong to its own playback controls.
  const isOnVideo = (event: KeyboardEvent | TouchEvent) => event.target instanceof HTMLVideoElement

  const handleKeyDown = (event: KeyboardEvent) => {
    if (isOnVideo(event)) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const handleTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) > 50) step(distance > 0 ? -1 : 1)
  }

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div className="gallery-header">
          <p className="gallery-kicker">GALLERY</p>
          <h2 className="gallery-title">ON AND OFF THE TRACK</h2>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.file}
              type="button"
              className="gallery-item"
              style={{ '--ratio': photo.width / photo.height } as CSSProperties}
              onClick={() => setActiveIndex(index)}
            >
              {photo.video ? (
                <>
                  <VideoPreview
                    src={`${baseUrl}gallery/thumbs/${photo.video}`}
                    poster={`${baseUrl}gallery/thumbs/${photo.file}`}
                    label={photo.alt}
                  />
                  <span className="gallery-play" aria-hidden="true"></span>
                </>
              ) : (
                <img
                  src={`${baseUrl}gallery/thumbs/${photo.file}`}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="Gallery viewer"
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches.length === 1 && !isOnVideo(event) ? event.touches[0].clientX : null
        }}
        onTouchEnd={handleTouchEnd}
      >
        {activePhoto && activeIndex !== null && (
          <>
            {activePhoto.video ? (
              <video
                src={`${baseUrl}gallery/${activePhoto.video}`}
                poster={`${baseUrl}gallery/${activePhoto.file}`}
                aria-label={activePhoto.alt}
                className="gallery-lightbox-media"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                key={activePhoto.file}
                src={`${baseUrl}gallery/${activePhoto.file}`}
                alt={activePhoto.alt}
                className="gallery-lightbox-media"
              />
            )}
            <button type="button" className="gallery-control gallery-close" aria-label="Close" onClick={close}>
              &times;
            </button>
            <button
              type="button"
              className="gallery-control gallery-prev"
              aria-label="Previous"
              onClick={() => step(-1)}
            >
              &#8249;
            </button>
            <button
              type="button"
              className="gallery-control gallery-next"
              aria-label="Next"
              onClick={() => step(1)}
            >
              &#8250;
            </button>
            <p className="gallery-count">
              {activeIndex + 1} / {photos.length}
            </p>
          </>
        )}
      </dialog>
    </section>
  )
}
