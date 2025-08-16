function login(){


    const usernameTag = document.getElementById("username-input")
    const username = usernameTag.value

    const passwordTag = document.getElementById("password-input")
    const password = passwordTag.value

    alert(username)
    alert(password)
}

function register(){
    const titleTag = document.getElementById("title")
    console.log("Old value =",titleTag.innerText)
    titleTag.innerText = "Register"

}

function result(){
    const titleTag = document.getElementById("Answer")
        const X = document.getElementById("X")
    const Xvalue = X.value
            const Y = document.getElementById("Y")
    const Yvalue = Y.value
   const ans = parseInt(X.value)+parseInt(Y.value)
    titleTag.innerText = "Answer: "+ans

}

function result2(){
    const titleTag = document.getElementById("Answer")
        const a = document.getElementById("a")
    const avalue = a.value
                const operator = document.getElementById("operator")
    const operatorvalue = operator.value
            const b = document.getElementById("b")
    const bvalue = b.value

 

    if (operatorvalue=="+"){
                 const ans = parseInt(a.value)+parseInt(b.value)
                 titleTag.innerText = "Answer: "+ans
} else if (operatorvalue=="-"){
                   const ans = parseInt(a.value)-parseInt(b.value)
                   titleTag.innerText = "Answer: "+ans
} else if (operatorvalue=="*"){
                const ans = parseInt(a.value)*parseInt(b.value)
                titleTag.innerText = "Answer: "+ans
}else if (operatorvalue=="/"){
        const ans = parseInt(a.value)/parseInt(b.value)
        titleTag.innerText = "Answer: "+ans
}else if (operatorvalue=="%"){
        const ans = parseInt(a.value)%parseInt(b.value)
        titleTag.innerText = "Answer: "+ans

} else {

                 titleTag.innerText = "Answer: Error"
}


   
    

}





let a = 5
let b = 3

console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b)

console.log(a>b)
console.log(a<b)
console.log(a==b)
console.log(a!=b)

let a1 = 8
let b1 = "8"

console.log(a1==b1)
console.log(a1===b1)




let money = 50

if (money>=199){
    console.log("eat 2")
} else if (money>=150){
        console.log("eat 3")
} else if (money>=100){
        console.log("eat 4")
} else if (money>=10){
        console.log("eat 5")
} else {
        console.log("eat 6")
}




























//console.log("Hellow world")
//console.log(123)
//console.log(1.23)
//console.log(true)
//console.log(false)
//list = [1,2,3,true]
//str = "SSSS"
//console.log(list[3])


//dct = {
//"Test":"lol",
//"age":5,
//"height":123

//}

//console.log(dct["Test"])
//console.log(dct["age"])
//console.log(dct["height"])