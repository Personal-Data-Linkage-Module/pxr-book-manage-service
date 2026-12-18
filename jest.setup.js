jest.setTimeout(999999);

// Node 19 以降は、グローバルの HTTP エージェントが既定で keep-alive になった。
// スタブサーバーが close() した後も、既存の接続が再利用され、「接続失敗」を期待するテストが Node 24 で失敗する。
// Node 18 以前の既定（keep-alive なし）に揃える。
require('http').globalAgent = new (require('http').Agent)({ keepAlive: false });
