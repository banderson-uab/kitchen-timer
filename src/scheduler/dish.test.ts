import { describe, it, expect } from 'vitest'
import { putInTime, takeOutTime, type Dish } from './dish.ts'

describe('putInTime', () => {
  it('put the turkey in 3 1/2 hours before serving', () => {
    const turkey: Dish = {
      name: 'Turkey',
      tempF: 325,
      cookMinutes: 180,
      restMinutes: 30,
    }
    const serve = new Date('2026-11-26T17:00')
    expect(putInTime(turkey, serve)).toEqual(new Date('2026-11-26T13:30'))
  })
  it('put rolls in for 15 minutes with no rest', () => {
    const rolls: Dish = {
      name: 'Rolls',
      tempF: 375,
      cookMinutes: 15,
      restMinutes: 0,
    }
    const serve = new Date('2026-11-26T17:00')
    expect(putInTime(rolls, serve)).toEqual(new Date('2026-11-26T16:45'))
  })
  it('take the turkey out at 4:30 pm', () => {
    const turkey: Dish = {
      name: 'Turkey',
      tempF: 325,
      cookMinutes: 180,
      restMinutes: 30,
    }
    const serve = new Date('2026-11-26T17:00')
    expect(takeOutTime(turkey, serve)).toEqual(new Date('2026-11-26T16:30'))
  })
})
