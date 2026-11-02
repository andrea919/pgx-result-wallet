import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Shows nothing. When the page (path) changes, it scrolls back to the top,
// the way a normal website does.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
