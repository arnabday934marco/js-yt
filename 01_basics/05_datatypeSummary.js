//how a datatype saved in the memory and which way they are
//accessed - according to this datatype are 2 kinds of

// #Primitive - not give referance give you a copy of it
// string, Number, Boolean, null, undefined, Symbol, BigInt

//js dynamicly typed language? yes, need not to tell datatype
const score = 100
const scoreValue = 100.3
const isLoggedIn = false
const outsideTemp = null
let userEmail; //become undefined
const id = Symbol('123')
const anotherId = Symbol('123')// id and anotherId both is unique,not the same

console.log(id === anotherId)//become false

const bigNum = 3424514854857485n
console.log(bigNum)



// # Non Primitive or referance type 
//array, Objects, Functions. 

const heros = ["shaktiman", "naagraj", "doga"]
let myObj = {
    name:"arnab",
    age:20
}//return type function object or object function

const myFunction = function(){
    console.log("Hello")
}

console.log(typeof myFunction, typeof heros, typeof(score), typeof scoreValue, typeof isLoggedIn, typeof outsideTemp, typeof id, typeof(anotherId));

// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function
//        Object  =>  object
