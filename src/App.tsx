import type { Dish } from './scheduler/dish.ts'
import type { Oven } from './scheduler/oven.ts'
import { planMeal } from './scheduler/meal.ts'
import { findOvenConflicts } from './scheduler/conflicts.ts'
import { useState } from 'react'
import './App.css'

const serveTime = new Date('2026-11-26T17:00')
const dishes: Dish[] = [
  { name: 'Turkey', tempF: 325, cookMinutes: 180, restMinutes: 30 },
  { name: 'Pie', tempF: 350, cookMinutes: 50, restMinutes: 60 },
  { name: 'Casserole', tempF: 400, cookMinutes: 45, restMinutes: 15 },
  { name: 'Rolls', tempF: 375, cookMinutes: 15, restMinutes: 0 },
]
const mainOven: Oven = { name: 'Main oven', racks: 2, maxTempF: 500 }
const toasterOven: Oven = { name: 'Toaster oven', racks: 1, maxTempF: 450 }
function formatTime(time: Date): string {
  return time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function App() {
  const plan = planMeal(dishes, serveTime)
  const [hasToaster, setHasToaster] = useState(false)
  const ovens = hasToaster ? [mainOven, toasterOven] : [mainOven]
  const conflicts = findOvenConflicts(dishes, ovens, serveTime)

  return (
    <main>
      <h1>Kitchen Timer</h1>
      <p>Serving at {formatTime(serveTime)}</p>
      <h2>Put-in plan</h2>
      <ol>
        {plan.map((action) => (
          <li key={action.dishName}>
            {formatTime(action.putInAt)}: {action.dishName} at {action.tempF}°F
          </li>
        ))}
      </ol>
      <label>
        <input
          type="checkbox"
          checked={hasToaster}
          onChange={(e) => setHasToaster(e.target.checked)}
        />
        I have a toaster oven too
      </label>
      <h2>Oven Clashes</h2>
      <div>
        {conflicts.length === 0 ? (
          <p>No conflicts!</p>
        ) : (
          <ul>
            {conflicts.map((c) => (
              <li key={c.at.getTime()}>
                Conflict at {formatTime(c.at)}, the dishes need{' '}
                {c.tempsF.map((t) => `${t}°F`).join(' and ')} but you have{' '}
                {ovens.length} {ovens.length === 1 ? 'oven.' : 'ovens.'}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
export default App
