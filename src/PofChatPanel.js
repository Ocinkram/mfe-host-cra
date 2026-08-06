import { useEffect, useRef } from 'react'
import { mountPofChat, unmountPofChat } from 'pofchat/App'

export function PofChatPanel() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    void mountPofChat(ref.current, { basename: '/' })

    return () => {
      unmountPofChat()
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{
        height: '100%',
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    />
  )
}
