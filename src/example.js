export function longestString(str1,srt2){
    if(str1.length > srt2.length) return srt2
    return str1
}

export function isPrime(num){
    if(typeof num !== 'number') throw new Error('Input must be a number')
    if(num <= 1) return false

    for(let i =2;i<= Math.sqrt(num);i++){
        if(num % i === 0) return false
    }
    return true
}