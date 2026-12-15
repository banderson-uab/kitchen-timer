import { putInTime, takeOutTime, type Dish } from './dish.ts'
import type { Oven } from './oven.ts'

export interface OvenConflict {
  at: Date
  tempsF: number[]
}

export function findOvenConflicts(
  dishes: Dish[],
  ovens: Oven[],
  serveTime: Date,
): OvenConflict[] {
  const conflicts: OvenConflict[] = []

  const momentsMs = [
    ...new Set(
      dishes
        .map((d) => putInTime(d, serveTime).getTime())
        .toSorted((a, b) => a - b),
    ),
  ]

  for (const ms of momentsMs) {
    const dishesInOven = dishes.filter(
      (d) =>
        putInTime(d, serveTime).getTime() <= ms &&
        ms < takeOutTime(d, serveTime).getTime(),
    )

    const diffTemps = [
      ...new Set(dishesInOven.map((d) => d.tempF).toSorted((a, b) => a - b)),
    ]

    if (diffTemps.length > ovens.length) {
      conflicts.push({ at: new Date(ms), tempsF: diffTemps })
    }
  }
  return conflicts
}
