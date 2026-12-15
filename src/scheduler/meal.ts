import { putInTime, type Dish } from './dish.ts'

export interface PutInAction {
  dishName: string
  tempF: number
  putInAt: Date
}

export function planMeal(dishes: Dish[], serveTime: Date): PutInAction[] {
  const actions = dishes.map((d) => ({
    dishName: d.name,
    tempF: d.tempF,
    putInAt: putInTime(d, serveTime),
  }))
  return actions.toSorted((a, b) => a.putInAt.getTime() - b.putInAt.getTime())
}
