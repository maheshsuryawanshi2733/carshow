import { useState, useEffect, useRef } from "react"
import gsap from "gsap"
import Loading from "./components/Loading"
import SmoothScrollTransition from "./components/SmoothScrollTransition"


const App = () => {
  const [isLoading, setIsLoading] = useState(true)
  const contentRef = useRef(null)

  useEffect(() => {
    // Disable browser scroll restoration and scroll to top on mount
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // Keep loading visible for at least 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
      
      // Fade in the main content smoothly
      gsap.to(contentRef.current, {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      {isLoading && <Loading onLoadingComplete={() => setIsLoading(false)} />}
      <div ref={contentRef} style={{ opacity: 0 }}>
        <SmoothScrollTransition />
      </div>
    </div>
  )
}

export default App