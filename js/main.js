document.addEventListener('DOMContentLoaded', function () {
  // 1. 移动端菜单切换
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () { navLinks.classList.toggle('open'); });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navLinks.classList.remove('open'); });
    });
  }

  // 2. 课程体系分类筛选
  var tabs = document.querySelectorAll('.f-tab');
  var cards = document.querySelectorAll('.course-card');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var cat = tab.getAttribute('data-cat');
      cards.forEach(function (card) {
        if (cat === 'all' || card.getAttribute('data-cat') === cat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 3. 点击课程“预约试听”自动填入表单并滚动
  window.selectCourse = function (courseName) {
    var sel = document.getElementById('stuCourse');
    if (sel) sel.value = courseName;
    var sec = document.getElementById('bookingSec');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  };

  // 4. 在线预约免费试听课凭证生成（含时间戳）
  var form = document.getElementById('trialForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = 'DJ-' + Math.floor(100000 + Math.random() * 900000);
      var now = new Date();
      var ts = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + ' ' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');

      var name = document.getElementById('stuName').value;
      var phone = document.getElementById('stuPhone').value;
      var course = document.getElementById('stuCourse').value;
      var campus = document.getElementById('stuCampus').value;

      var box = document.getElementById('voucherBox');
      box.style.display = 'block';
      box.innerHTML =
        '<strong style="color:#065F46;">✅ 南京得骥教育 · 免费试听预约凭证已生成（编号：' + code + '）</strong>' +
        '<div style="margin-top:8px;font-size:14px;line-height:1.7;">' +
          '提交时间：<strong>' + ts + '</strong><br>' +
          '学员姓名：' + name + ' | 联系电话：' + phone + '<br>' +
          '预约课程：<strong>' + course + '</strong> | 意向校区：' + campus +
        '</div>' +
        '<div style="margin-top:8px;font-size:12px;color:#047857;">💡 提示：请截图保存此凭证，教务老师将在工作时间联系您确认具体试听排课时间。</div>';
    });
  }
});
