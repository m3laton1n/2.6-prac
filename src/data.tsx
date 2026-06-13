// Импорты изображений (замените на свои пути)
import dunePartTwo from './images/dune_part_two.jpg';
import oppenheimer from './images/oppenheimer.jpg';
import barbie from './images/barbie.jpg';
import avatar from './images/avatar_the_way_of_water.jpg';
import joker from './images/joker_folie_a_deux.jpg';
import duneStill from './images/dune_part_two_still.jpg';
import oppenheimerStill from './images/oppenheimer_still.jpg';
import barbieStill from './images/barbie_still.jpg';

// Изображения для верхних блоков
const heroImages = [
  { src: dunePartTwo, alt: 'Дюна: Часть вторая' },
  { src: oppenheimer, alt: 'Оппенгеймер' },
  { src: barbie, alt: 'Барби' },
  { src: avatar, alt: 'Аватар: Путь воды' },
];

// Фильмы для карточек (верхние три)
const topMovies = [
  {
    src: joker,
    title: 'Джокер: Безумие на двоих',
    description: 'Продолжение истории одного из самых знаковых антигероев комиксов. Фильм исследует глубины безумия.',
  },
  {
    src: duneStill,
    title: 'Дюна: Часть вторая',
    description: 'Эпическая научно-фантастическая сага о борьбе за Аракис продолжается с новыми поворотами сюжета.',
  },
  {
    src: oppenheimerStill,
    title: 'Оппенгеймер',
    description: 'Биографическая драма о создателе атомной бомбы и моральном выборе учёного.',
  },
];

// Главный фильм (серый блок)
const featuredMovie = {
  src: barbieStill,
  title: 'Барби (2023)',
  description: 'Ироничная и яркая комедия Греты Гервиг о самоопределении и принятии себя, сочетающая сатиру на поп‑культуру с тёплой человеческой историей. Фильм стал культурным феноменом и собрал впечатляющую кассу. Великолепная игра актёров, острый юмор и актуальная повестка делают этот фильм одним из самых обсуждаемых кинопроизведений года.',
};

// Фильмы для нижних карточек
const bottomMovies = [
  {
    src: avatar,
    title: 'Аватар: Путь воды',
    description: 'Продолжение истории о планете Пандора и её обитателях с потрясающими визуальными эффектами.',
  },
  {
    src: joker,
    title: 'Джокер: Безумие на двоих',
    description: 'Продолжение истории одного из самых знаковых антигероев комиксов.',
  },
  {
    src: dunePartTwo,
    title: 'Дюна: Часть вторая',
    description: 'Эпическая научно-фантастическая сага о борьбе за Аракис с масштабными батальными сценами.',
  },
];

export { heroImages, topMovies, featuredMovie, bottomMovies };