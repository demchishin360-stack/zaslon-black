'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** true только после гидратации: сервер и первый клиентский рендер — false. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
