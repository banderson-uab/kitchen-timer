export interface Dish {
    name: string
    tempF: number
    cookMinutes: number
    restMinutes: number
}

export function putInTime(dish: Dish, serveTime: Date): Date {
    const putInMS = serveTime.getTime() - ((dish.cookMinutes + dish.restMinutes) * 60_000)
    return new Date(putInMS)
}

export function takeOutTime(dish: Dish, serveTime: Date): Date {
    const takeOutMS = serveTime.getTime() - (dish.restMinutes * 60_000)
    return new Date(takeOutMS)
}