// 1. إدارة النقاط (تحميل الرصيد)
let points = parseInt(localStorage.getItem('userPoints')) || 50;
const pointsDisplay = document.getElementById('points');

function updatePointsDisplay() {
    pointsDisplay.innerText = points;
    localStorage.setItem('userPoints', points);
}

// 2. نظام التبديل بين الصفحات (الاختبار والمتجر)
function showPage(pageName) {
    const container = document.getElementById('quiz-container');
    const claimBtn = document.getElementById('claim-btn');
    
    if (pageName === 'store') {
        claimBtn.style.display = "none";
        container.innerHTML = `
            <h2>🛍️ المتجر الأسطوري</h2>
            <div class="item">
                <p>خلفية "الوضع الليلي" (Dark Mode)</p>
                <button onclick="buyItem(30, 'dark')">شراء بـ 30 كوينز</button>
            </div>
            <div class="item">
                <p>شخصية "البطاطس الراقصة"</p>
                <button onclick="buyItem(50, 'avatar')">شراء بـ 50 كوينز</button>
            </div>
        `;
    } else {
        renderQuiz(); // دالة لإظهار الاختبار
    }
}

// 3. دالة الشراء وخصم النقاط
function buyItem(price, itemType) {
    if (points >= price) {
        points -= price;
        updatePointsDisplay();
        alert("✅ مبروك! تم الشراء بنجاح.");
        
        if(itemType === 'dark') {
            document.body.style.backgroundColor = "#333";
            document.body.style.color = "#fff";
        }
    } else {
        alert("❌ رصيدك غير كافٍ! العب كويزات أكتر.");
    }
}

// 4. دالة إظهار الاختبار
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = `
        <h3>سؤال: بتعمل إيه لما النت يقطع؟</h3>
        <button onclick="finishQuiz()">بنام</button>
        <button onclick="finishQuiz()">بعيط</button>
    `;
}

function finishQuiz() {
    document.getElementById('claim-btn').style.display = "block";
}

function collectPoints() {
    points += 10;
    updatePointsDisplay();
    alert("💰 مبروك! أخدت 10 كوينز.");
    document.getElementById('claim-btn').style.display = "none";
}

// تشغيل العداد عند البداية
updatePointsDisplay();
renderQuiz();