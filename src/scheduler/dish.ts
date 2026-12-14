export interface Dish {
    name: string
    tempF: number
    cookMinutes: number
    restMinutes: number
}

export function putInTime(dish: Dish, serveTime: Date): Date {
    let putInSecs = serveTime.getTime() - ((dish.cookMinutes + dish.restMinutes) * 60_000)
    return new Date(putInSecs)
}