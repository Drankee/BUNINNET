// Chili rain
(function() {
  var rain = document.getElementById('chili-rain');
  for (var i = 0; i < 12; i++) {
    var el = document.createElement('div');
    el.className = 'chili';
    el.textContent = '🌶️';
    el.style.left = Math.random() * 100 + '%';
    el.style.animationDuration = (5 + Math.random() * 7) + 's';
    el.style.animationDelay = Math.random() * 6 + 's';
    el.style.fontSize = (12 + Math.random() * 8) + 'px';
    rain.appendChild(el);
  }
})();

// Tabs
window.switchTab = function(name) {
  var tabs = document.querySelectorAll('.tab-content');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active-tab');
  }
  var btns = document.querySelectorAll('.tab-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('active');
  }
  document.getElementById('tab-' + name).classList.add('active-tab');
  if (event && event.target) {
    event.target.classList.add('active');
  }
};

// Online counter
(function() {
  var countEl = document.getElementById('online-count');
  var baseCount = 1847392;
  setInterval(function() {
    var change = Math.floor(Math.random() * 200) - 80;
    baseCount += change;
    countEl.textContent = baseCount.toLocaleString('ru-RU');
  }, 3000);
})();

// Servers
(function() {
  var servers = [
    {f:'🇺🇸',n:'США',c:'Вашингтон DC',s:'online'},
    {f:'🇨🇦',n:'Канада',c:'Торонто',s:'online'},
    {f:'🇲🇽',n:'Мексика',c:'Мехико',s:'online'},
    {f:'🇵🇦',n:'Панама',c:'Панама-Сити',s:'warn'},
    {f:'🇧🇷',n:'Бразилия',c:'Сан-Паулу',s:'online'},
    {f:'🇦🇷',n:'Аргентина',c:'Буэнос-Айрес',s:'online'},
    {f:'🇨🇱',n:'Чили',c:'Сантьяго',s:'online'},
    {f:'🇨🇴',n:'Колумбия',c:'Богота',s:'warn'},
    {f:'🇵🇪',n:'Перу',c:'Лима',s:'online'},
    {f:'🇬🇧',n:'Великобритания',c:'Лондон',s:'online'},
    {f:'🇮🇪',n:'Ирландия',c:'Дублин',s:'online'},
    {f:'🇫🇷',n:'Франция',c:'Париж',s:'online'},
    {f:'🇳🇱',n:'Нидерланды',c:'Амстердам',s:'online'},
    {f:'🇧🇪',n:'Бельгия',c:'Брюссель',s:'online'},
    {f:'🇨🇭',n:'Швейцария',c:'Цюрих',s:'online'},
    {f:'🇦🇹',n:'Австрия',c:'Вена',s:'online'},
    {f:'🇩🇪',n:'Германия',c:'Франкфурт',s:'online'},
    {f:'🇮🇹',n:'Италия',c:'Рим',s:'warn'},
    {f:'🇪🇸',n:'Испания',c:'Мадрид',s:'online'},
    {f:'🇵🇹',n:'Португалия',c:'Лиссабон',s:'online'},
    {f:'🇳🇴',n:'Норвегия',c:'Осло',s:'online'},
    {f:'🇸🇪',n:'Швеция',c:'Стокгольм',s:'online'},
    {f:'🇫🇮',n:'Финляндия',c:'Хельсинки',s:'online'},
    {f:'🇩🇰',n:'Дания',c:'Копенгаген',s:'online'},
    {f:'🇮🇸',n:'Исландия',c:'Рейкьявик',s:'online'},
    {f:'🇵🇱',n:'Польша',c:'Варшава',s:'online'},
    {f:'🇨🇿',n:'Чехия',c:'Прага',s:'online'},
    {f:'🇪🇪',n:'Эстония',c:'Таллинн',s:'online'},
    {f:'🇱🇻',n:'Латвия',c:'Рига',s:'online'},
    {f:'🇱🇹',n:'Литва',c:'Вильнюс',s:'online'},
    {f:'🇦🇱',n:'Албания',c:'Тирана',s:'offline'},
    {f:'🇽🇰',n:'Косово',c:'Приштина',s:'online'},
    {f:'🇦🇪',n:'ОАЭ',c:'Дубай',s:'online'},
    {f:'🇹🇷',n:'Турция',c:'Стамбул',s:'online'},
    {f:'🇮🇱',n:'Израиль',c:'Тель-Авив',s:'warn'},
    {f:'🇪🇬',n:'Египет',c:'Каир',s:'online'},
    {f:'🇸🇩',n:'Судан',c:'Хартум',s:'online'},
    {f:'🇰🇪',n:'Кения',c:'Найроби',s:'online'},
    {f:'🇿🇦',n:'ЮАР',c:'Йоханнесбург',s:'warn'},
    {f:'🇯🇵',n:'Япония',c:'Токио',s:'online'},
    {f:'🇰🇷',n:'Южная Корея',c:'Сеул',s:'online'},
    {f:'🇸🇬',n:'Сингапур',c:'Азиатский хаб',s:'online'},
    {f:'🇹🇭',n:'Таиланд',c:'Бангкок',s:'online'},
    {f:'🇻🇳',n:'Вьетнам',c:'Ханой',s:'online'},
    {f:'🇲🇾',n:'Малайзия',c:'Куала-Лумпур',s:'online'},
    {f:'🇮🇳',n:'Индия',c:'Мумбаи',s:'online'},
    {f:'🇦🇺',n:'Австралия',c:'Сидней',s:'online'},
    {f:'🇳🇿',n:'Новая Зеландия',c:'Веллингтон',s:'online'},
    {f:'🇦🇶',n:'Антарктида',c:'Мак-Мердо',s:'warn'},
    {f:'🌶️',n:'Бунин-Сити',c:'СРН — родной узел',s:'online'},
    {f:'⚓',n:'Дрочанцев-Сити',c:'СРН — портовый узел',s:'online'},
    {f:'🛰️',n:'Orbital Reaper',c:'400км орбита',s:'online'}
  ];

  var grid = document.getElementById('servers-grid');
  for (var i = 0; i < servers.length; i++) {
    var sv = servers[i];
    var div = document.createElement('div');
    div.className = 'server-card';
    if (sv.n === 'Бунин-Сити') div.style.borderColor = 'rgba(255,26,26,0.35)';
    if (sv.n === 'Orbital Reaper') div.style.borderColor = 'rgba(255,26,26,0.4)';
    if (sv.n === 'Антарктида') div.style.borderColor = 'rgba(100,180,255,0.3)';
    div.innerHTML = '<span class="status-dot status-' + sv.s + '"></span><div><div style="font-weight:700;font-size:12px;">' + sv.f + ' ' + sv.n + '</div><div style="font-size:9px;color:#666;">' + sv.c + '</div></div>';
    grid.appendChild(div);
  }
})();

// Speed test — пинг 3–20 мс
window.runSpeedTest = function() {
  var btn = document.getElementById('speed-btn');
  var bar = document.getElementById('speed-bar');
  var container = document.getElementById('speed-bar-container');
  var result = document.getElementById('speed-result');

  btn.disabled = true;
  btn.textContent = 'Тестируем...';
  container.style.display = 'block';
  result.textContent = '--';

  var progress = 0;
  var interval = setInterval(function() {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(interval);
      var ping = Math.floor(Math.random() * 18) + 3;
      result.textContent = ping;
      btn.disabled = false;
      btn.textContent = 'Проверить снова';
    }
  }, 150);
};