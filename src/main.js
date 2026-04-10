document.addEventListener('DOMContentLoaded', () => {
    const harus_node = document.getElementById('content');
    if (!harus_node) {
        return;
    }

    const harus = new HarusFramework(harus_node, {
        startpage: 'top.haruml'
    });
    harus.start();
    setTimeout(() => {
    rdbox(1000);
    }, 1000);
});
//headerは下にスクロールしたら上に隠す
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // 下にスクロールしている場合、ヘッダーを隠す
        header.style.top = '-60px'; // ヘッダーの高さに合わせて調整
    } else {
        // 上にスクロールしている場合、ヘッダーを表示する
        header.style.top = '0';
    }
    lastScrollTop = scrollTop;
});

//id:random-debugにrdbox(n)1文字からn文字までのランダムな文字列をストリーム表示する
function rdbox(n) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const box = document.getElementById('random-debug');
    let currentLength = 0;

    const interval = setInterval(() => {
        if (currentLength >= n) {
            clearInterval(interval);
            return;
        }
        const randomChar = chars.charAt(Math.floor(Math.random() * chars.length));
        box.textContent += randomChar;
        currentLength++;
    }, 10); // 100msごとに文字を追加
}

