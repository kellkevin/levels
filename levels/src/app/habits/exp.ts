import { Habit } from './habit.model';

export const EXP_PER_CHECK = 10;

export function expForHabit(habit: Habit): number {
	return habit.completedDates.length * EXP_PER_CHECK;
}