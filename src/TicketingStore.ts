// Node/Express + TypeScript ticketing API (build variant 2)

export interface Ticketing {
  id: number
  name: string
  rating?: string
}

const items: Ticketing[] = []
let seq = 0

export function all(): Ticketing[] {
  return items
}

export function add(name: string): Ticketing {
  const item: Ticketing = { id: ++seq, name }
  items.push(item)
  return item
}
