const net = require('net')

const PORT = 3000

net
    // 接続されたら何をするか設定
    .createServer((socket) => {
        // まずは接続されたことを表示
        console.log('connected')

        // データを受け取ったら何をするかを設定
        socket.on('data', (data) => {
            // 受け取ったデータを表示
            console.log(`recieved: ${data}`)
            // 受け取ったデータをそのまま送り返す
            socket.write(data)
        })

        // 接続が閉じたら何をするか設定
        socket.on('close', () => {
            console.log('connection closed')
        })
    })
    // ポートを指定して、サーバを起動
    // 自分自身からの接続、かつ、ポート番号3000の場合のみ接続許可
    .listen(PORT, '127.0.0.1')

console.log(`Server started on port ${PORT}`)