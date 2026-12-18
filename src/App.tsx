import type { Dish } from './scheduler/dish.ts'
import type { Oven } from './scheduler/oven.ts'
import { planMeal } from './scheduler/meal.ts'
import { findOvenConflicts } from './scheduler/conflicts.ts'
import { useState } from 'react'
import './App.css'

const serveTime = new Date('2026-11-26T17:00')
const startingDishes: Dish[] = [
  { name: 'Turkey', tempF: 325, cookMinutes: 180, restMinutes: 30 },
  { name: 'Pie', tempF: 350, cookMinutes: 50, restMinutes: 60 },
]

const mainOven: Oven = { name: 'Main oven', racks: 2, maxTempF: 500 }
const toasterOven: Oven = { name: 'Toaster oven', racks: 1, maxTempF: 450 }
const emptyForm = { name: '', tempF: '', cookMinutes: '', restMinutes: '0' }

function formatTime(time: Date): string {
  return time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function App() {
  const [form, setForm] = useState(emptyForm)
  const [dishes, setDishes] = useState(startingDishes)
  const [hasToaster, setHasToaster] = useState(false)
  const [error, setErrors] = useState('')

  const plan = planMeal(dishes, serveTime)
  const ovens = hasToaster ? [mainOven, toasterOven] : [mainOven]
  const conflicts = findOvenConflicts(dishes, ovens, serveTime)

  function removeDish(name: string) {
    setDishes(dishes.filter((d) => d.name !== name))
  }

  function addDish() {
    const name = form.name.trim()
    const dish: Dish = {
      name,
      tempF: Number(form.tempF),
      cookMinutes: Number(form.cookMinutes),
      restMinutes: Number(form.restMinutes),
    }

    const errorMessage = `You already have a dish called ${name}.`

    if (dishes.some((d) => d.name === name)) {
      setErrors(errorMessage)
      return
    }

    if (dishes.some((d) => d.name === '')) {
      setErrors('Dish name cannot be blank')
      return
    }

    setDishes([...dishes, dish])
    setForm(emptyForm)
    setErrors('')
  }

  return (
    <main>
      <h1>Kitchen Timer</h1>
      <p>Serving at {formatTime(serveTime)}</p>
      <h2>Add a dish</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          addDish()
        }}
      >
        <label>
          Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label>
          Temperature
          <input
            type="number"
            min={100}
            value={form.tempF}
            onChange={(e) => setForm({ ...form, tempF: e.target.value })}
            required
          />
        </label>
        <label>
          Cook Time
          <input
            type="number"
            min={1}
            value={form.cookMinutes}
            onChange={(e) => setForm({ ...form, cookMinutes: e.target.value })}
            required
          />
        </label>
        <label>
          Rest Time
          <input
            type="number"
            min={0}
            value={form.restMinutes}
            onChange={(e) => setForm({ ...form, restMinutes: e.target.value })}
            required
          />
        </label>
        <button type="submit">Add dish</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <h2>Put-in plan</h2>
      <ol>
        {plan.map((action) => (
          <li key={action.dishName}>
            {formatTime(action.putInAt)}: {action.dishName} at {action.tempF}°F
            <button type="button" onClick={() => removeDish(action.dishName)}>
              Remove
            </button>
          </li>
        ))}
      </ol>
      <label className="toggle">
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
