'use client'

/*
  SETUP — Next.js App Router, React, Tailwind v4, Embla v9
  Save as src/app/components/Carousel.js. Run this once in your project root.

  npm install --save-exact embla-carousel@9.0.0-rc04 embla-carousel-react@9.0.0-rc04 embla-carousel-auto-scroll@9.0.0-rc04 embla-carousel-autoplay@9.0.0-rc04 embla-carousel-fade@9.0.0-rc04 embla-carousel-wheel-gestures@9.0.0-rc02 @heroicons/react@2

  All plugins above are imported, so install them even if a feature is off.
  import Carousel, { CarouselArrows, CarouselNavigation } from '@/app/components/Carousel'
  The named import { Carousel } also works. No separate gallery file needed.
  Use cards (array of JSX elements) OR images (array of image paths).

  RECIPES — use these in a page or component. No client directive needed there.

  Reviews with your existing cards, outside arrows, free drag and continuous motion
    <Carousel cards={reviewCards} autoScroll speed={0.7} label="Customer reviews" />

  Fleet gallery with fade, thumbnails, bottom arrows and a bordered background
    <Carousel images={[car.thumbnailImage, ...(car.images ?? [])]} alt={car.model} />

  Locked grid, one card on phones, two on tablets, three on desktop.
  Each arrow moves a page. Dots represent pages. Use slidesToScroll={1} for one card.
    <Carousel cards={cards} perView={{ base: 1, md: 2, lg: 3 }} dragFree={false}
      slidesToScroll="auto" navigation="dots" loop={false} />

  Hero slideshow with a timed change every five seconds
    <Carousel images={photos} alt="Our fleet" navigation="dots" autoplay={5000}
      imageClassName="object-cover" arrows="sides" />

  Centered slider showing part of the neighboring slides, with momentum then snap
    <Carousel cards={cards} perView={1.3} align="center" dragFree="snap" navigation="counter" />

  Continuous logo strip with no arrows or navigation
    <Carousel cards={logos} perView={{ base: 2, lg: 5 }} autoScroll speed={1}
      arrows={false} navigation={false} drag={false} wheel={false} />

  Sliding photos, only buttons enabled, no touch drag or trackpad scrolling
    <Carousel images={photos} effect="slide" drag={false} wheel={false} />

  Custom footer using the named controls. Children replace the default footer.
    <Carousel cards={cards} arrows={false} dragFree={false}>
      <CarouselArrows className="mt-2">
        <CarouselNavigation type="dots" />
      </CarouselArrows>
    </Carousel>

  OPTIONS
  perView        Number >= 1 or { base, sm, md, lg, xl, '2xl' }. Values carry up.
  gap            Pixels between cards. Use 0 for edge-to-edge slides.
  slidesToScroll Positive integer or "auto" for each visible group.
  dragFree       false = snap, true = free, "snap" = coast then snap.
  drag / wheel   Independent booleans. wheelAxis="x" preserves vertical page scroll.
                 Use "y" to drive the horizontal track with a vertical mouse wheel.
  loop           Wrap when enough slides exist. Embla disables looping if needed.
  align          "start", "center" or "end". duration={25} controls snap timing
                 in Embla units (higher is slower). startSnap={0} is zero-based.
  arrows         "sides", "bottom", true (sides) or false.
  navigation     "dots", "counter", "thumbnails" (images only), or false.
  effect         "slide" or "fade". Fade and thumbnail mode use one slide per
                 view and one per step. For a multi-image row set effect="slide"
                 and navigation="dots" or false. Images default to a manual gallery.
  autoScroll     Off by default. true = continuous movement. speed is pixels per frame,
                 startDelay is milliseconds. direction="forward" or "backward".
  autoplay       Milliseconds between steps or true for 4000. Wins over autoScroll.
                 Fade uses timed autoplay if autoScroll is requested.
  pauseOnHover   Defaults to true. Set false to keep moving under the mouse.
                 Keyboard focus pauses playback. Reduced motion starts paused.
  className      Outer section. imageClassName replaces "object-contain".
  sizes          Next Image sizes for the main pictures. Use "100vw" for a hero.
  label          Accessible name. Give each carousel on a page a distinct label.

  Examples and APIs: https://www.embla-carousel.com/docs/examples/predefined
  https://www.embla-carousel.com/docs/api/options
  https://www.embla-carousel.com/docs/plugins/auto-scroll
  https://www.embla-carousel.com/docs/plugins/autoplay
*/

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import Autoplay from 'embla-carousel-autoplay'
import Fade from 'embla-carousel-fade'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

const Controls = createContext(null)
const reviewLayout = { base: 1, sm: 1.18, md: 1.92, xl: 3.125 }

// Tailwind sees complete class names. CSS variables let the counts vary per instance.
function slideWidths(perView) {
  const counts = typeof perView === 'number' ? { base: perView } : perView
  const widths = {}
  let count = 1
  for (const size of ['base', 'sm', 'md', 'lg', 'xl', '2xl']) {
    count = Math.max(1, Number(counts[size]) || count)
    widths['--slide-' + size] = 100 / count + '%'
  }
  return widths
}

/**
 * Reusable Embla v9 carousel for cards, reviews, photo galleries, and slideshows.
 *
 * Supply either `cards` or `images`. If both are supplied, `images` takes priority.
 *
 * @param {Object} props
 *
 * @param {import('react').ReactElement[]} [props.cards=[]]
 * JSX elements to display, such as ReviewCard or VehicleCard components.
 * Example: cards={reviews.map(review => <ReviewCard key={review.id} {...review} />)}
 *
 * @param {string[]} [props.images]
 * Image paths or URLs. Automatically enables the photo gallery defaults.
 * Example: images={['/images/front.jpg', '/images/interior.jpg']}
 *
 * @param {string} [props.alt='Fleet vehicle']
 * Description used for image alt text. Each image receives its photo number.
 *
 * @param {string} [props.label]
 * Accessible name for the whole carousel. Defaults to alt for images,
 * or "Carousel" for cards. Example: label="Customer reviews"
 *
 * @param {'slide' | 'fade'} [props.effect]
 * Transition style. "slide" moves horizontally. "fade" crossfades photos.
 * Defaults to "fade" for images and "slide" for cards.
 * Fade always displays one slide at a time.
 *
 * @param {false | 'dots' | 'thumbnails' | 'counter'} [props.navigation]
 * Bottom navigation. false hides it. "dots" shows one dot per scroll position.
 * "thumbnails" shows clickable image previews. "counter" displays "1 / 5".
 * Defaults to "thumbnails" for images and false for cards.
 * Thumbnail navigation requires images and displays one image at a time.
 *
 * @param {boolean | 'sides' | 'bottom'} [props.arrows]
 * Arrow placement. true or "sides" places arrows beside the carousel.
 * "bottom" places arrows beneath it. false hides them.
 * Defaults to "bottom" for images and "sides" for cards.
 *
 * @param {number | {
 *   base?: number,
 *   sm?: number,
 *   md?: number,
 *   lg?: number,
 *   xl?: number,
 *   '2xl'?: number
 * }} [props.perView]
 * Number of visible slides. Accepts a number or responsive breakpoint object.
 * Example: perView={3}
 * Example: perView={{ base: 1, md: 2, lg: 3 }}
 * Fractions reveal neighboring slides. Example: perView={1.3}
 * Values carry through larger breakpoints until another value is supplied.
 * Fade and thumbnail navigation override this to one slide.
 *
 * @param {number} [props.gap]
 * Space between slides in pixels. Defaults to 24 for cards and 0 for images.
 *
 * @param {number | 'auto'} [props.slidesToScroll=1]
 * Slides advanced by each arrow. "auto" advances a visible group of slides.
 * Dots correspond to groups when this exceeds one.
 * Fade and thumbnail navigation override this to one.
 *
 * @param {'start' | 'center' | 'end'} [props.align]
 * Alignment of slides in the viewport.
 * Defaults to "center" for images and "start" for cards.
 *
 * @param {boolean} [props.loop=true]
 * Allows wrapping from the last slide to the first.
 * Embla can disable looping when there are too few slides to fill the track.
 *
 * @param {boolean} [props.drag=true]
 * Enables dragging with a mouse or touch. Wheel scrolling is controlled separately.
 *
 * @param {boolean | 'snap'} [props.dragFree]
 * false locks movement to slide positions.
 * true allows free scrolling and stopping between slides.
 * "snap" allows momentum before settling onto a slide position.
 * Defaults to true for cards and false for images. Fade always uses false.
 *
 * @param {boolean} [props.wheel]
 * Enables mouse wheel and trackpad control.
 * Defaults to true for cards and false for images.
 *
 * @param {'x' | 'y'} [props.wheelAxis='x']
 * Wheel input direction used to move the horizontal carousel.
 * "x" uses horizontal gestures. "y" uses vertical mouse-wheel movement.
 *
 * @param {number} [props.duration=25]
 * Timing of animated arrow and navigation movements in Embla units.
 * Higher values produce slower transitions. This value is not milliseconds.
 *
 * @param {number} [props.startSnap=0]
 * Initial scroll position, starting from zero.
 * With grouped slides, this identifies a group rather than an individual card.
 *
 * @param {boolean} [props.autoScroll=false]
 * Enables continuous automatic movement. Adjust its speed with speed.
 * When using fade, enables timed autoplay instead.
 *
 * @param {number} [props.speed=0.7]
 * Continuous scrolling speed in pixels per animation frame.
 * Applies to autoScroll with the slide effect.
 *
 * @param {number} [props.startDelay=800]
 * Delay in milliseconds before continuous scrolling starts.
 *
 * @param {'forward' | 'backward'} [props.direction='forward']
 * Direction of continuous automatic scrolling.
 *
 * @param {boolean | number} [props.autoplay=false]
 * Automatically advances between slide positions.
 * true uses 4000 milliseconds. A number sets the interval in milliseconds.
 * Example: autoplay={5000}
 * Takes priority over continuous autoScroll when both are enabled.
 *
 * @param {boolean} [props.pauseOnHover=true]
 * Pauses automatic movement while the mouse is over the carousel.
 * Keyboard focus also pauses playback.
 *
 * @param {string} [props.imageClassName='object-contain']
 * Classes applied to the main images.
 * "object-contain" shows the entire image.
 * "object-cover" fills the image area and may crop its edges.
 *
 * @param {string} [props.sizes='(max-width: 768px) 100vw, 60vw']
 * Next Image sizes describing the rendered image width at each breakpoint.
 * Use "100vw" for full-width hero images.
 *
 * @param {string} [props.className='']
 * Additional classes for the outer carousel section.
 *
 * @param {import('react').ReactNode} [props.children]
 * Custom bottom controls replacing the default bottom navigation.
 * CarouselArrows and CarouselNavigation can be placed here.
 *
 * @returns {import('react').ReactElement | null}
 */

export function Carousel({
  cards = [],
  images,
  alt = 'Fleet vehicle',
  label = images ? alt : 'Carousel',
  effect = images ? 'fade' : 'slide',
  navigation = /** @type {'dots' | 'thumbnails' | 'counter' | false} */ (images ? 'thumbnails' : false),
  arrows = /** @type {'sides' | 'bottom' | boolean} */ (images ? 'bottom' : 'sides'),
  perView = images ? 1 : reviewLayout,
  gap = images ? 0 : 24,
  slidesToScroll = /** @type {number | 'auto'} */ (1),
  align = /** @type {'start' | 'center' | 'end'} */ (images ? 'center' : 'start'),
  loop = true,
  drag = true,
  dragFree = /** @type {boolean | 'snap'} */ (!images),
  wheel = !images,
  wheelAxis = /** @type {'x' | 'y'} */ ('x'),
  duration = 25,
  startSnap = 0,
  autoScroll = false,
  speed = 0.7,
  startDelay = 800,
  direction = /** @type {'forward' | 'backward'} */ ('forward'),
  autoplay = /** @type {boolean | number} */ (false),
  pauseOnHover = true,
  imageClassName = 'object-contain',
  sizes = '(max-width: 768px) 100vw, 60vw',
  className = '',
  children,
}) {
  const slides = images ? images.filter(Boolean) : cards
  const fade = effect === 'fade'
  const single = fade || (images && navigation === 'thumbnails')
  const timed = autoplay || (fade && autoScroll)
  const mode = timed ? 'autoplay' : autoScroll ? 'autoScroll' : null
  const plugins = []
  if (fade) plugins.push(Fade())
  if (wheel) plugins.push(WheelGesturesPlugin({ forceWheelAxis: wheelAxis }))
  if (timed) {
    plugins.push(
      Autoplay({
        delay: typeof autoplay === 'number' ? autoplay : 4000,
        stopOnLastSnap: !loop,
      }),
    )
  } else if (autoScroll) {
    plugins.push(AutoScroll({ speed, startDelay, direction }))
  }

  const [ref, api] = useEmblaCarousel(
    {
      loop: loop && slides.length > 1,
      align,
      draggable: drag,
      dragFree: fade ? false : dragFree,
      dragThreshold: 15,
      slidesToScroll: single ? 1 : slidesToScroll,
      duration,
      startSnap,
    },
    plugins,
  )

  const [state, setState] = useState({ selected: 0, count: 0, prev: false, next: false })
  useEffect(() => {
    if (!api) return
    function sync() {
      setState({
        selected: api.selectedSnap(),
        count: api.snapList().length,
        prev: api.canGoToPrev(),
        next: api.canGoToNext(),
      })
    }
    sync()
    api.on('select', sync).on('reinit', sync)
    return () => {
      api.off('select', sync).off('reinit', sync)
    }
  }, [api])

  const root = useRef(null)
  const [paused, setPaused] = useState(false)
  usePlayback(api, mode, root, paused, setPaused, pauseOnHover)

  if (!slides.length) return null
  const multiple = state.count > 1
  const sideArrows = arrows === 'sides' || arrows === true
  const controls = { ...state, api, images: images ? slides : null, alt }
  const viewport = (
    <div
      ref={ref}
      className={`min-w-0 flex-1 overflow-hidden ${images ? 'rounded-xl border border-divider bg-stone-50' : 'py-3'}`}
    >
      <div
        className="flex touch-pan-y items-stretch"
        style={{ ...slideWidths(single ? 1 : perView), marginLeft: -gap }}
      >
        {slides.map((slide, index) => (
          <div
            key={images ? slide + index : (slide?.key ?? index)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            inert={fade && state.selected !== index}
            className="flex min-w-0 shrink-0 basis-(--slide-base) sm:basis-(--slide-sm)
                       md:basis-(--slide-md) lg:basis-(--slide-lg) xl:basis-(--slide-xl)
                       2xl:basis-(--slide-2xl)"
            style={{ paddingLeft: gap }}
          >
            {images ? (
              <div className="relative aspect-video w-full">
                <Image
                  src={slide}
                  alt={`${alt} — photo ${index + 1}`}
                  fill
                  draggable={false}
                  sizes={sizes}
                  loading="lazy"
                  className={imageClassName}
                />
              </div>
            ) : (
              slide
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const nav = navigation && <CarouselNavigation type={navigation} />
  return (
    <Controls.Provider value={controls}>
      <section
        ref={root}
        aria-label={label}
        aria-roledescription="carousel"
        className={`flex w-full min-w-0 flex-col gap-4 ${className}`}
      >
        {sideArrows ? <CarouselArrows>{viewport}</CarouselArrows> : <div className="flex min-w-0">{viewport}</div>}
        {multiple && (children ?? (arrows === 'bottom' ? <CarouselArrows>{nav}</CarouselArrows> : nav))}
        {multiple && mode && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="cursor-pointer self-center text-sm text-primary underline underline-offset-4"
          >
            {paused ? 'Play' : 'Pause'} carousel
          </button>
        )}
      </section>
    </Controls.Provider>
  )
}

export default Carousel

// Put the viewport, dots, thumbnails or a counter between the two arrows.
export function CarouselArrows({ children, className = '' }) {
  const { api, count, prev, next } = useContext(Controls)
  const button = `flex size-10 shrink-0 cursor-pointer items-center justify-center
    rounded-full border border-primary text-primary transition-colors
    enabled:hover:bg-primary enabled:hover:text-white disabled:cursor-default disabled:opacity-30`

  return (
    <div className={`flex min-w-0 items-center justify-center gap-3 ${className}`}>
      {count > 1 && (
        <button
          type="button"
          aria-label="Previous slide"
          className={button}
          disabled={!prev}
          onClick={() => api.goToPrev()}
        >
          <ChevronLeftIcon className="size-5" aria-hidden="true" />
        </button>
      )}
      {children}
      {count > 1 && (
        <button
          type="button"
          aria-label="Next slide"
          className={button}
          disabled={!next}
          onClick={() => api.goToNext()}
        >
          <ChevronRightIcon className="size-5" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

/**
 * @param {{ type?: 'dots' | 'thumbnails' | 'counter', className?: string }} props
 */
export function CarouselNavigation({ type = 'dots', className = '' }) {
  const { api, count, selected, images, alt } = useContext(Controls)
  const row = useRef(null)
  const thumbs = type === 'thumbnails' && images && images.length === count

  // Move only the thumbnail strip, so an off-screen carousel never scrolls the page.
  useEffect(() => {
    const strip = row.current
    const button = strip?.children[selected]
    if (!button) return
    const left = button.offsetLeft
    const right = left + button.offsetWidth
    if (left < strip.scrollLeft) strip.scrollLeft = left
    if (right > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = right - strip.clientWidth
  }, [selected, count, thumbs])

  if (count < 2) return null
  if (type === 'counter') {
    return (
      <span className={`text-center text-sm tabular-nums text-primary ${className}`}>
        {selected + 1} / {count}
      </span>
    )
  }

  return (
    <div
      ref={row}
      className={`relative flex min-w-0 overflow-x-auto ${thumbs ? 'flex-1 gap-3' : 'justify-center-safe'} ${className}`}
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={thumbs ? `View ${alt} photo ${index + 1}` : `Go to page ${index + 1}`}
          aria-pressed={selected === index}
          onClick={() => api.goTo(index)}
          className={
            thumbs
              ? `relative aspect-video min-w-24 max-w-48 flex-1 cursor-pointer overflow-hidden
               rounded-lg border-2 bg-stone-50 transition-colors focus-visible:-outline-offset-4
               ${selected === index ? 'border-primary' : 'border-divider opacity-60 hover:opacity-100'}`
              : 'grid size-8 shrink-0 cursor-pointer place-items-center focus-visible:-outline-offset-2'
          }
        >
          {thumbs ? (
            <Image src={images[index]} alt="" fill sizes="192px" className="object-contain" />
          ) : (
            <span className={`size-2.5 rounded-full ${selected === index ? 'bg-primary' : 'bg-divider'}`} />
          )}
        </button>
      ))}
    </div>
  )
}

// Embla v9 plugins need play() after initialization and after a resize/reinit.
function usePlayback(api, mode, root, paused, setPaused, pauseOnHover) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(reduced.matches)
    update()
    reduced.addEventListener('change', update)
    return () => reduced.removeEventListener('change', update)
  }, [setPaused])

  useEffect(() => {
    const node = root.current
    if (!api || !mode || !node) return
    let timer
    let dragging = false
    const player = () => api.plugins()[mode]

    function stop() {
      clearTimeout(timer)
      player()?.stop()
    }

    function play() {
      if (paused || dragging || api.snapList().length < 2) return
      if (pauseOnHover && node.matches(':hover') && window.matchMedia('(hover: hover)').matches) return
      if (node.querySelector(':focus-visible')) return
      player()?.play()
    }

    function resume() {
      stop()
      timer = setTimeout(play, 500)
    }
    function down() {
      dragging = true
      stop()
    }
    function up() {
      dragging = false
      resume()
    }
    function enter(event) {
      if (pauseOnHover && event.pointerType === 'mouse') stop()
    }
    function leave(event) {
      if (pauseOnHover && event.pointerType === 'mouse') resume()
    }

    // Stop before a control moves the track. Resume after a click, drag or wheel.
    const events = new AbortController()
    const options = { signal: events.signal, capture: true }
    node.addEventListener('pointerenter', enter, { ...options, capture: false })
    node.addEventListener('pointerleave', leave, { ...options, capture: false })
    node.addEventListener('click', resume, options)
    node.addEventListener('wheel', resume, { ...options, passive: true })
    node.addEventListener('focusin', resume, options)
    node.addEventListener('focusout', resume, options)
    api.on('pointerdown', down).on('pointerup', up).on('reinit', up)
    play()
    return () => {
      events.abort()
      api.off('pointerdown', down).off('pointerup', up).off('reinit', up)
      stop()
    }
  }, [api, mode, root, paused, pauseOnHover])
}
