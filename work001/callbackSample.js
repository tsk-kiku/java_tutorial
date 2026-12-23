function add(v1, v2) {
    console.log(`func:add`)
    return v1 + v2
}

// コールバック関数を受け取る引数を設定
function calculate(v1, v2, callback) {
    console.log(`func:calculate`)
    return callback(v1, v2)
}

// コールバック関数にaddを設定
const addResult = calculate(1, 2, add)
console.log(addResult)

// コールバック関数を切り替えてみる。
function multiply(v1, v2) {
    console.log(`func:multiply`)
    return v1 * v2
}
const multiplyResult = calculate(1, 2, multiply)
console.log(multiplyResult)

// 例えば、５秒後に実行するようなメソッド
function hello() {
    console.log('hello')
}
setTimeout(hello, 5000)

// 以下のように書くとエラーとなる。
// hello関数の自体ではなく、処理結果を渡しているからである。
//setTimeout(hello(), 5000)

setTimeout(() => {
    console.log('hello2')
}, 10000)