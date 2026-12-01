document.addEventListener('DOMContentLoaded', function () {
  // 1. 移动端菜单切换
  var menuBtn = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', function () { navMenu.classList.toggle('open'); });
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navMenu.classList.remove('open'); });
    });
  }

  // 2. 核心课程分类筛选
  var tabs = document.querySelectorAll('.f-tab');
  var cards = document.querySelectorAll('.course-card');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var filter = tab.getAttribute('data-filter');
      cards.forEach(function (card) {
        var cats = card.getAttribute('data-cat');
        card.style.display = (filter === 'all' || cats.indexOf(filter) !== -1) ? 'flex' : 'none';
      });
    });
  });

  // 3. 首屏 10 秒升学规划表单
  var quickForm = document.getElementById('quickForm');
  if (quickForm) {
    quickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = document.getElementById('quickResult');
      res.style.display = 'block';
      res.innerHTML = '✅ <strong>预约成功！</strong>已为 <strong>' + document.getElementById('qName').value +
        '</strong> 登记【' + document.getElementById('qGrade').value + '】1对1学情评估，教研顾问将在2小时内致电 <strong>' +
        document.getElementById('qPhone').value + '</strong>。';
    });
  }

  // 4. 到校试听日期默认设为今天 & 生成体验凭证
  var vDate = document.getElementById('vDate');
  if (vDate) {
    var now = new Date();
    var todayStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    vDate.setAttribute('min', todayStr);
    vDate.value = todayStr;
  }

  var visitForm = document.getElementById('visitForm');
  if (visitForm) {
    visitForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = 'DJ-' + Math.floor(100000 + Math.random() * 900000);
      var res = document.getElementById('visitResult');
      res.style.display = 'block';
      res.innerHTML = '🎫 <strong>到校试听体验凭证已生成（编号：' + code + '）</strong><br>' +
        '预约人：' + document.getElementById('vName').value + '（' + document.getElementById('vPhone').value + '）<br>' +
        '预约日期：<strong>' + document.getElementById('vDate').value + '</strong> · ' + document.getElementById('vCourse').value +
        '<br>💡 请截图保存，到校前台出示即可免费试听并领取考点手册。';
    });
  }
});
