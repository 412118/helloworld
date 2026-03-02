// script.js
const content = {
    zh: { morning: "早安，世界", afternoon: "午安，世界", evening: "晚安，世界", quote: "生活不在於呼吸的次數，而在於那些令你屏息的時刻。", locale: "zh-TW" },
    en: { morning: "Good Morning, World", afternoon: "Good Afternoon, World", evening: "Good Evening, World", quote: "Life is not measured by the breaths we take, but by the moments that take our breath away.", locale: "en-US" },
    jp: { morning: "おはよう、世界", afternoon: "こんにちは、世界", evening: "こんばんは、世界", quote: "小さな幸せを大切に、今日も素敵な一日を。", locale: "ja-JP" },
    ko: { morning: "좋은 아침, 세계", afternoon: "안녕하세요, 세계", evening: "좋은 저녁, 세계", quote: "당신의 하루가 따뜻한 미소로 가득하기를 바랍니다.", locale: "ko-KR" }
};

function updateApp() {
    const now = new Date();
    const hours = now.getHours();
    const lang = document.getElementById('lang-switch').value;
    const data = content[lang];

    // 1. 更新時間
    document.getElementById('clock').textContent = now.toLocaleTimeString('en-GB', { hour12: false });
    
    // 2. 更新日期 (隨語系自動格式化)
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    document.getElementById('full-date').textContent = now.toLocaleDateString(data.locale, dateOptions);

    // 3. 智慧問候邏輯
    let timeKey = "evening";
    if (hours >= 5 && hours < 12) {
        timeKey = "morning";
        document.getElementById('emoji-icon').textContent = "🌅";
    } else if (hours >= 12 && hours < 18) {
        timeKey = "afternoon";
        document.getElementById('emoji-icon').textContent = "☕";
    } else {
        document.getElementById('emoji-icon').textContent = "🌙";
    }

    document.getElementById('hello-text').textContent = data[timeKey];
    document.getElementById('quote').textContent = data.quote;
}

// 事件監聽與啟動
document.getElementById('lang-switch').addEventListener('change', updateApp);
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.style.filter = document.body.style.filter === 'sepia(0.5)' ? 'none' : 'sepia(0.5)';
});

// 每秒刷新
setInterval(updateApp, 1000);
updateApp(); // 初始化顯示