import { expForHabit, EXP_BY_EFFORT } from './exp';

describe('expForHabit', () => {
	it('is zero with no check-offs', ()=> {
		expect(expForHabit({ id: '1', name: 'Read', kind: 'build', completedDates: [], effort: 'hard' })).toBe(0)
	});

	it('gives the same EXP per day for build and quit habits',()=>{
		const dates = ['2026-11-01','2026-11-02'],
		build = expForHabit({id: '1', name: 'Read', kind: 'build', completedDates: dates, effort: 'easy'}), 
		quit = expForHabit({id: '1', name: 'Read', kind: 'build', completedDates: dates, effort: 'hard'});

		expect(build).toBe(2 * EXP_BY_EFFORT.easy);
		expect(quit).toBe(2 * EXP_BY_EFFORT.hard);
	})
});