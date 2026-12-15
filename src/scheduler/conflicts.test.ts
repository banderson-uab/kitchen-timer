import { describe, it, expect } from 'vitest'
import { findOvenConflicts } from './conflicts.ts'
import type { Dish } from './dish.ts'
import type { Oven } from './oven.ts'

const serve = new Date('2026-11-26T17:00')
const turkey: Dish = {
  name: 'Turkey',
  tempF: 325,
  cookMinutes: 180,
  restMinutes: 30,
}
const pie: Dish = { name: 'Pie', tempF: 350, cookMinutes: 50, restMinutes: 60 }
const rolls: Dish = {
  name: 'Rolls',
  tempF: 375,
  cookMinutes: 15,
  restMinutes: 0,
}
const mainOven: Oven = { name: 'Main oven', racks: 2, maxTempF: 500 }
const toasterOven: Oven = { name: 'Toaster oven', racks: 1, maxTempF: 450 }

describe('findOvenConflicts', () => {
  it('finds nothing for an empty meal', () => {
    expect(findOvenConflicts([], [mainOven], serve)).toEqual([])
  })

  it('finds nothing when there are enough ovens', () => {
    expect(
      findOvenConflicts([turkey, pie, rolls], [mainOven, toasterOven], serve),
    ).toEqual([])
  })

  it('flags the moment two temperatures need one oven', () => {
    expect(findOvenConflicts([turkey, pie, rolls], [mainOven], serve)).toEqual([
      { at: new Date('2026-11-26T15:10'), tempsF: [325, 350] },
    ])
  })

  it('reports two dishes going in together only once', () => {
    const broccoli: Dish = {
      name: 'Broccoli',
      tempF: 425,
      cookMinutes: 15,
      restMinutes: 0,
    }
    expect(findOvenConflicts([rolls, broccoli], [mainOven], serve)).toEqual([
      { at: new Date('2026-11-26T16:45'), tempsF: [375, 425] },
    ])
  })

  it('lets dishes at the same temperature share an oven', () => {
    const stuffing: Dish = {
      name: 'Stuffing',
      tempF: 325,
      cookMinutes: 45,
      restMinutes: 0,
    }
    expect(findOvenConflicts([turkey, stuffing], [mainOven], serve)).toEqual([])
  })

  it('no conflict when one dish comes out as another goes in', () => {
    const casserole: Dish = {
      name: 'Casserole',
      tempF: 400,
      cookMinutes: 45,
      restMinutes: 15,
    }
    expect(findOvenConflicts([pie, casserole], [mainOven], serve)).toEqual([])
  })
})
