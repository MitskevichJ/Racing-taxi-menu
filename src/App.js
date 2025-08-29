import React from 'react';
import { BrowserRouter as Router, Switch, Route, NavLink } from 'react-router-dom';
import './index.css'; // Если у вас есть стили

function TaxiPage() {
  return (
    <>
      <h1>Гоночное такси</h1>
      <p>
        Гоночное такси – отличная возможность насладиться скоростью и мастерством гонщика, сидя на месте штурмана, и стать свидетелем настоящего мастерства профессиональных инструкторов Сочи Автодрома, в полной мере ощутив крутые виражи на самой современной гоночной трассе России.
      </p>
    </>
  );
}

function DriftPage() {
  return (
    <>
      <h1>Дрифт-такси</h1>
      <p>
        Только на Сочи Автодроме вас ждет уникальная возможность промчаться по трассе Формулы 1 на максимально возможной скорости в управляемом заносе на легендарной «королеве дрифта» Nissan Silvia!
      </p>
      <p>
        Прокатитесь на дрифт-такси с вице-чемпионом Межконтинентального кубка по дрифту под эгидой FIA 2017 года Аркадием Цареградцевым и испытайте на себе, что значат скоростные постановки и эффектные заносы!
      </p>
    </>
  );
}

function TimeAttackPage() {
  return (
    <>
      <h1>Гонка Time Attack</h1>
      <p>
        Гонка Time Attack создана для тех, кто любит ставить рекорды – открытое соревнование на гражданских автомобилях не предполагает контактной борьбы пилотов во время заезда, но позволит в полной мере ощутить скорость, найти идеальную траекторию и реализовать весь потенциал своего автомобиля. Каждый участник проезжает по Сочи Автодрому определённое количество кругов, а в зачёт идёт только лучшее время одного круга из всех заездов. Для того, чтобы попробовать свои силы на лучшей гоночной трассе страны, Вам понадобится исправный легковой автомобиль на летних шинах и шлем.
      </p>
    </>
  );
}

function ForzaPage() {
  return (
    <>
      <h1>Forza Karting Sochi</h1>
      <p>
        В Олимпийском парке работает новый открытый развлекательный картинг центр мирового уровня!
      </p>
      <p>
        Вас ждут большая, широкая, безопасная трасса и супер современные карты европейского производства c двигателями мощностью 13 л.с. Трасса длинной более 500 метров оборудована системой хронометража, фиксирующей данные заезда в режиме реального времени. По окончании заезда каждый пилот получает распечатку со своими результатами.
      </p>
    </>
  );
}

function Menu() {
  return (
    <nav className="menu">
      <NavLink exact to="/" className="menu__item" activeClassName="menu__item-active">
        Главная
      </NavLink>
      <NavLink to="/drift" className="menu__item" activeClassName="menu__item-active">
        Дрифт-такси
      </NavLink>
      <NavLink to="/timeattack" className="menu__item" activeClassName="menu__item-active">
        Time Attack
      </NavLink>
      <NavLink to="/forza" className="menu__item" activeClassName="menu__item-active">
        Forza Karting
      </NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Menu />
      <Switch>
        <Route exact path="/" component={TaxiPage} />
        <Route path="/drift" component={DriftPage} />
        <Route path="/timeattack" component={TimeAttackPage} />
        <Route path="/forza" component={ForzaPage} />
      </Switch>
    </Router>
  );
}