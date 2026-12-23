// 一般的な関数の宣言
function add1(v1, v2) {
    return v1 + v2
}

const result1 = add1(1, 2)
console.log(`result1 = ${result1}`)

// 関数を変数に代入
const add2 = function (v1, v2) {
    return v1 + v2
}

console.log(add2)
const result2 = add2(1, 2)
console.log(`result2 = ${result2}`)

// 省略した書き方
const add3 = (v1, v2) => {
    return v1 + v2
}

console.log(add3)
const result3 = add3(1, 2)
console.log(`result3 = ${result3}`)
