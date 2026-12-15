import { Effort, Habit } from './habit.model';


export const EXP_BY_EFFORT: Record<Effort, number> = {
	easy: 10,
	medium: 40,
	hard: 90
}

export function expForHabit(habit: Habit): number {
	return habit.completedDates.length * EXP_BY_EFFORT[habit.effort];
}

