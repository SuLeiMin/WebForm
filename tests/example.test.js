import {describe,it,expect} from 'vitest'
import { longestString } from '../src/example'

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