import { useEffect } from 'react'

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = `${title} | Lens Vision Pro`

    let descTag: HTMLMetaElement | null = null
    let prevDescription: string | null = null
    if (description) {
      descTag = document.querySelector('meta[name="description"]')
      if (descTag) {
        prevDescription = descTag.getAttribute('content')
        descTag.setAttribute('content', description)
      }
    }

    return () => {
      document.title = prevTitle
      if (descTag && prevDescription !== null) {
        descTag.setAttribute('content', prevDescription)
      }
    }
  }, [title, description])
}
