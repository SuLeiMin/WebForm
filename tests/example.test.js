import {describe,it,expect} from 'vitest'
import { longestString,isPrime } from '../src/example'


describe('example.longestString', () => {
  
})


describe('example.isPrime', () => {
    it('treats 0 and 1 as non-prime,and 2 as prime',() =>{
        expect(isPrime(0)).toBe(false)
        expect(isPrime(1)).toBe(false)
        expect(isPrime(2)).toBe(true)
    })
})

/*
describe('example.longestString', () => {
    it('returns the logest string', () =>{
        const longest = longestString('pikachu','snorlax')

        expect(longest).toBe('pikachu')
    })

    it('space between strings', () =>{
        const longest = longestString(' ay ','snorlax')

        expect(longest).toBe(' ay ')
    })

     it('equal to the first string ', () =>{
        const longest = longestString('aaa','aaa')

        expect(longest).toBe('aaa')
    })

    
})

describe('example.isPrime', () => {
  it('returns true for small prime numbers', () => {
    expect(isPrime(2)).toBe(true)
    expect(isPrime(3)).toBe(true)
    expect(isPrime(5)).toBeTruthy()
  })

  it('returns false for small prime numbers', () => {
    expect(isPrime(1)).toBe(false)
    expect(isPrime(0)).toBe(false)
    expect(isPrime(0)).toBeFalsy()
  })

  it('matches results in an array using toEqual', () => {
        const numbers = [2,3,4,5]
        const results = numbers.map(isPrime)

        expect(results).toEqual([true,true,false,true])
    })

     it('detects prime within a filtered list', () => {
       const numbers = [1,2,3,4,5,6,7]
       const primes = numbers.filter(isPrime)

       expect(primes).toContain(7)
       expect(primes).not.toContain(4)
    })

    it('throws an error when passed a non-number', () => {
       const badCall = () => isPrime('pikachu')

       expect(badCall).toThrow()
       expect(badCall).toThrow('Input must be a number')
    })


    it('has correct type for result', () => {
       expect(isPrime(7)).toBeTypeOf('boolean')
       expect(typeof isPrime(8)).toBe('boolean')
    })
})
*/