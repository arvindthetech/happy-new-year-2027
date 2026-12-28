import { useEffect } from 'react'
import { SITE_CONFIG } from '../config/site'

export function useDocumentMeta(title: string, description?: string): void {
  useEffect(() => {
    document.title = `${title} | ${SITE_CONFIG.brandName}`
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
