import { describe, it, expect } from 'vitest'
import { planMeal, type PutInAction } from './meal.ts'
import type { Dish } from './dish.ts'

const serve = new Date('2026-11-26T17:00')
const turkey: Dish = {
  name: 'Turkey',
  tempF: 325,
  cookMinutes: 180,
  restMinutes: 30,
}
const rolls: Dish = {
  name: 'Rolls',
  tempF: 375,
  cookMinutes: 15,
  restMinutes: 0,
}
const pie: Dish = { name: 'Pie', tempF: 350, cookMinutes: 50, restMinutes: 60 }

describe('planMeal', () => {
  it('returns nothing for an empty meal', () => {
    expect(planMeal([], serve)).toEqual([])
  })

  it('orders dishes by put-in time, earliest first', () => {
    const plan = planMeal([rolls, turkey, pie], serve)
    expect(plan.map((a) => a.dishName)).toEqual(['Turkey', 'Pie', 'Rolls'])
  })

  it('give each action its time and temperature', () => {
    const action: PutInAction = {
      dishName: 'Rolls',
      tempF: 375,
      putInAt: new Date('2026-11-26T16:45'),
    }
    expect(planMeal([rolls], serve)).toEqual([action])
  })

  it('keep original order for dishes that go in at the same time', () => {
    const beans: Dish = {
      name: 'Green Beans',
      tempF: 375,
      cookMinutes: 15,
      restMinutes: 0,
    }
    const plan = planMeal([beans, rolls], serve)
    expect(plan.map((a) => a.dishName)).toEqual(['Green Beans', 'Rolls'])
  })
})
