import { useEffect } from 'react'
import { useAnimation, useInView } from 'framer-motion'
import { useRef } from 'react'

export const useScrollAnimation = (animationType = 'fadeInUp') => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()

  const animations = {
    fadeInUp: {
      initial: { opacity: 0, y: 60 },
      animate: { opacity: 1, y: 0 }
    },
    fadeInLeft: {
      initial: { opacity: 0, x: -60 },
      animate: { opacity: 1, x: 0 }
    },
    fadeInRight: {
      initial: { opacity: 0, x: 60 },
      animate: { opacity: 1, x: 0 }
    },
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 }
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 }
    },
    slideInUp: {
      initial: { opacity: 0, y: 100 },
      animate: { opacity: 1, y: 0 }
    }
  }

  useEffect(() => {
    if (isInView) {
      controls.start(animations[animationType].animate)
    }
  }, [isInView, controls, animationType])

  return {
    ref,
    initial: animations[animationType].initial,
    animate: controls,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export const useStaggerAnimation = (items = [], delay = 0.1, options = {}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  const effect = options.effect || 'fadeUp'
  const distance = options.distance ?? 60

  const buildInitial = (idx) => {
    switch (effect) {
      case 'alternateX': {
        const dir = idx % 2 === 0 ? -1 : 1
        return { opacity: 0, x: dir * distance }
      }
      case 'fromLeft':
        return { opacity: 0, x: -distance }
      case 'fromRight':
        return { opacity: 0, x: distance }
      case 'fadeUp':
      default:
        return { opacity: 0, y: distance / 2 }
    }
  }

  const buildAnimate = () => ({ opacity: 1, x: 0, y: 0 })

  return {
    ref,
    isInView,
    getItemAnimation: (index, overrideEffect) => {
      const eff = overrideEffect || effect
      // recompute initial if override is used
      const init = eff === effect ? buildInitial(index) : (() => {
        // temporarily compute with different effect
        const tempOpts = { effect: eff, distance }
        switch (tempOpts.effect) {
          case 'alternateX': {
            const dir = index % 2 === 0 ? -1 : 1
            return { opacity: 0, x: dir * distance }
          }
          case 'fromLeft':
            return { opacity: 0, x: -distance }
          case 'fromRight':
            return { opacity: 0, x: distance }
          case 'fadeUp':
          default:
            return { opacity: 0, y: distance / 2 }
        }
      })()

      return {
        initial: init,
        animate: isInView ? buildAnimate() : init,
        transition: {
          duration: 0.6,
          ease: 'easeOut',
          delay: index * delay
        }
      }
    }
  }
}