import test from 'node:test'
import assert from 'node:assert/strict'
import {careerTenure,worldTime,CAREER_START_MS} from '../src/components/experienceTime.js'
const calc = s => careerTenure(Date.parse(s))
test('calendar-based IST service tenure',()=>{
 assert.deepEqual(careerTenure(CAREER_START_MS),{years:0,months:0,days:0,hours:0,minutes:0})
 assert.deepEqual(calc('2026-12-27T20:44:35+05:30'),{years:3,months:3,days:0,hours:11,minutes:44})
 assert.deepEqual(calc('2026-12-27T08:59:59+05:30'),{years:3,months:2,days:29,hours:23,minutes:59})
 assert.deepEqual(calc('2024-02-29T09:00:00+05:30'),{years:0,months:5,days:2,hours:0,minutes:0})
})
test('Tokyo clock date crosses midnight independently of India',()=>{
 const z=worldTime(Date.parse('2026-12-27T22:45:00+05:30'))
 assert.equal(z.india.time,'22:45:00');assert.equal(z.tokyo.time,'02:15:00')
 assert.match(z.india.date,/27 Dec/);assert.match(z.tokyo.date,/28 Dec/)
})
