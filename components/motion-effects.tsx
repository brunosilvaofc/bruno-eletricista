"use client"

import { useEffect } from "react"

export function MotionEffects() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let observer: IntersectionObserver | null = null

    const reveal = (element: HTMLElement, instant = false) => {
      if (instant) element.setAttribute("data-reveal-instant", "")
      element.dataset.revealState = "visible"
      observer?.unobserve(element)
    }

    const revealAncestors = (target: Element) => {
      let element: Element | null = target
      while (element) {
        if (element instanceof HTMLElement && element.matches("[data-reveal]")) {
          reveal(element, true)
        }
        element = element.parentElement
      }
    }

    const revealHashTarget = () => {
      if (!window.location.hash) return
      let id = window.location.hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // A malformed fragment can still be a literal element ID.
      }
      const target = document.getElementById(id) ?? document.getElementsByName(id)[0]
      if (!target) return
      revealAncestors(target)
      target.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => reveal(element, true))
    }

    const revealFocused = (event: FocusEvent) => {
      if (event.target instanceof Element) revealAncestors(event.target)
    }

    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        elements.forEach((element) => reveal(element, true))
        observer?.disconnect()
      }
    }

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) reveal(entry.target as HTMLElement)
          })
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
      )
    }

    elements.forEach((element) => {
      if (!observer || element.getBoundingClientRect().top < window.innerHeight) {
        reveal(element, true)
      } else {
        element.dataset.revealState = "pending"
        observer.observe(element)
      }
    })

    // Hydration may happen after the browser has followed an initial fragment.
    revealHashTarget()
    if (document.activeElement instanceof Element) revealAncestors(document.activeElement)
    document.addEventListener("focusin", revealFocused)
    window.addEventListener("hashchange", revealHashTarget)
    reducedMotion.addEventListener("change", handleMotionPreference)

    return () => {
      observer?.disconnect()
      document.removeEventListener("focusin", revealFocused)
      window.removeEventListener("hashchange", revealHashTarget)
      reducedMotion.removeEventListener("change", handleMotionPreference)
      elements.forEach((element) => {
        delete element.dataset.revealState
        element.removeAttribute("data-reveal-instant")
      })
    }
  }, [])

  return null
}
