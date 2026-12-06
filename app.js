/* =========================================================
   Новогодний стол — конструктор меню с выбором персон
   ========================================================= */

const CATS = [
  {id:'salads', name:'Салаты',   icon:'#i-bowl'},
  {id:'snacks', name:'Закуски',  icon:'#i-skewer'},
  {id:'hot',    name:'Горячее',  icon:'#i-pot'},
  {id:'soups',  name:'Супы',     icon:'#i-soup'},
  {id:'fruits', name:'Фрукты',   icon:'#i-leaf'},
  {id:'sweets', name:'Сладости', icon:'#i-cake'},
  {id:'bakery', name:'Выпечка',  icon:'#i-bread'},
  {id:'cheese', name:'Сыры',     icon:'#i-cheese'},
  {id:'drinks', name:'Напитки',  icon:'#i-glass'},
];

const GROUPS = [
  {id:'veg',     name:'Овощи, зелень и фрукты'},
  {id:'meat',    name:'Мясо, птица и рыба'},
  {id:'dairy',   name:'Молочное, сыры и яйца'},
  {id:'grocery', name:'Бакалея, соусы и специи'},
  {id:'sweets',  name:'Сладкое и фрукты'},
  {id:'drinks',  name:'Напитки, лёд и какао'},
];

const DISHES = [
  /* ---- базовый стол ---- */
  {id:'olivie', cat:'salads', name:'Оливье', img:'olivie.webp', time:'35 мин',
   desc:'Яйца, колбаска, картошка, горошек и солёные огурчики.',
   items:[
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Колбаска',q:'80 г',g:'meat'},{n:'Горошек консервированный',q:'3 ст. л.',g:'grocery'},
    {n:'Огурцы солёные',q:'2 шт',g:'grocery'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Майонез',q:'2 ст. л.',g:'grocery'}]},

  {id:'caesar', cat:'salads', name:'Цезарь', img:'caesar.webp', time:'30 мин',
   desc:'Грудка, романо, соус Цезарь, сухарики, черри и пармезан.',
   items:[
    {n:'Куриная грудка',q:'150 г',g:'meat'},{n:'Салат романо',q:'1 пучок',g:'veg'},
    {n:'Соус Цезарь',q:'2 ст. л.',g:'grocery'},{n:'Батон',q:'2 ломтик',g:'grocery'},
    {n:'Черри',q:'6 шт',g:'veg'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Пармезан',q:'30 г',g:'dairy'}]},

  {id:'herring', cat:'salads', name:'Сельдь под шубой', img:'herring.webp', time:'40 мин',
   desc:'Классический салат из сельди, свёклы, картофеля, моркови и лука под майонезом.',
   items:[
    {n:'Сельдь',q:'150 г',g:'meat'},{n:'Свёкла',q:'2 шт',g:'veg'},
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Майонез',q:'3 ст. л.',g:'grocery'}]},

  {id:'cheese', cat:'salads', name:'Сырный салат', img:'cheese.webp', time:'15 мин',
   desc:'Сыр, чеснок, яйца и майонез — на помидорках, в маленькой тарелочке.',
   items:[
    {n:'Сыр твёрдый',q:'100 г',g:'dairy'},{n:'Чеснок',q:'1 зубчик',g:'veg'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Майонез',q:'2 ст. л.',g:'grocery'},
    {n:'Помидоры',q:'2 шт',g:'veg'}]},

  {id:'carrot', cat:'salads', name:'Морковный салат', img:'carrot.webp', time:'15 мин',
   desc:'Морковь, чеснок и сыр — маленькая тарелочка под закуску.',
   items:[
    {n:'Морковь',q:'2 шт',g:'veg'},{n:'Сыр твёрдый',q:'60 г',g:'dairy'},
    {n:'Чеснок',q:'1 зубчик',g:'veg'},{n:'Майонез',q:'1 ст. л.',g:'grocery'}]},

  {id:'greek', cat:'salads', name:'Греческий салат', img:'salad.webp', time:'15 мин',
   desc:'Спелые томаты, огурец, фета, каламата и орегано.',
   recipe:{source:{name:'BBC Good Food · Greek salad',url:'https://www.bbcgoodfood.com/recipes/greek-salad'},
     note:'Оригинал рассчитан на 4 порции как гарнир. Пропорции адаптированы, способ приготовления — по источнику.',
     steps:[
      'Помидоры нарежьте крупными дольками, огурец очистите, удалите семена и нарежьте.',
      'Красный лук нарежьте тонкими полукольцами.',
      'Сложите овощи в миску, добавьте оливки, орегано, кубики феты и оливковое масло.',
      'Слегка посолите, аккуратно перемешайте и подавайте с хлебом.']},
   items:[
    {n:'Помидоры',q:'4 шт',g:'veg'},{n:'Огурец',q:'1 шт',g:'veg'},
    {n:'Лук красный',q:'0.5 шт',g:'veg'},{n:'Оливки каламата',q:'16 шт',g:'grocery'},
    {n:'Орегано',q:'1 ч. л.',g:'grocery'},{n:'Фета',q:'85 г',g:'dairy'},
    {n:'Масло оливковое',q:'4 ст. л.',g:'grocery'}]},

  {id:'tomato', cat:'snacks', name:'Помидорки с сырной шапкой', img:'tomato.webp', time:'15 мин',
   desc:'Черри под сырной шапкой с чесноком и зеленью.',
   items:[
    {n:'Черри',q:'10 шт',g:'veg'},{n:'Сыр твёрдый',q:'70 г',g:'dairy'},
    {n:'Чеснок',q:'1 зубчик',g:'veg'},{n:'Майонез',q:'1 ст. л.',g:'grocery'},
    {n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'caviar', cat:'snacks', name:'Тарталетки с красной икрой', img:'caviar.webp', time:'10 мин',
   desc:'Масло, красная икра и зелень — самая новогодняя закуска.',
   items:[
    {n:'Тарталетки',q:'6 шт',g:'grocery'},{n:'Икра красная',q:'60 г',g:'meat'},
    {n:'Масло сливочное',q:'30 г',g:'dairy'},{n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'salmon', cat:'snacks', name:'Бутерброды с красной рыбой', img:'salmon.webp', time:'10 мин',
   desc:'Багет с крем-сыром, слабосолёным лососем, огурцом и укропом.',
   items:[
    {n:'Багет',q:'4 ломтика',g:'bakery'},{n:'Крем-сыр',q:'2 ст. л.',g:'dairy'},
    {n:'Лосось слабосолёный',q:'120 г',g:'meat'},{n:'Огурец',q:'0.5 шт',g:'veg'},
    {n:'Лимон',q:'0.5 шт',g:'veg'},{n:'Укроп',q:'2 веточки',g:'veg'}]},

  {id:'skewers', cat:'snacks', name:'Шпажки: сыр, колбаса, оливки', img:'skewersnew.webp', time:'15 мин',
   desc:'Сыр, колбаска, оливки и маслины на шпажках.',
   items:[
    {n:'Сыр твёрдый',q:'60 г',g:'dairy'},{n:'Колбаска',q:'80 г',g:'meat'},
    {n:'Оливки',q:'50 г',g:'grocery'},{n:'Маслины',q:'50 г',g:'grocery'},
    {n:'Шпажки',q:'6 шт',g:'grocery'}]},

  {id:'sausage', cat:'snacks', name:'Небольшая колбасная нарезка', img:'sausage.webp', time:'5 мин',
   desc:'Колбаска и часть сыра от шпажек, горчица рядом.',
   items:[
    {n:'Колбаска',q:'80 г',g:'meat'},{n:'Сыр твёрдый',q:'40 г',g:'dairy'},
    {n:'Горчица',q:'1 ст. л.',g:'grocery'}]},

  {id:'hotchicken', cat:'hot', name:'Картофель с курицей в сметане', img:'hotchicken.webp', time:'60 мин',
   desc:'Запечённые картофель, курица, помидорки, морковь и лук в сметане или майонезе.',
   items:[
    {n:'Картофель',q:'3 шт',g:'veg'},{n:'Куриное филе',q:'150 г',g:'meat'},
    {n:'Помидоры',q:'2 шт',g:'veg'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'3 ст. л.',g:'dairy'},
    {n:'Майонез',q:'1 ст. л.',g:'grocery'},{n:'Масло оливковое',q:'1 ст. л.',g:'grocery'},
    {n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'pumpkinsoup', cat:'soups', name:'Тыквенный крем-суп', img:'pumpkinsoup.webp', time:'40 мин',
   desc:'Шёлковистый суп с гренками и тыквенными семечками.',
   recipe:{source:{name:'BBC Good Food · Pumpkin soup',url:'https://www.bbcgoodfood.com/recipes/pumpkin-soup'},
     note:'Оригинал на 6 порций. Количества адаптированы, последовательность — по источнику.',
     steps:[
      'Разогрейте оливковое масло и 5 минут жарьте мелко нарезанный лук до мягкости.',
      'Добавьте нарезанную тыкву и готовьте ещё 8–10 минут, пока она не начнёт мягнеть.',
      'Влейте бульон, посолите, доведите до кипения и варите 10 минут.',
      'Добавьте сливки, снова доведите до кипения и пробейте блендером до шелковистости.',
      'Подсушите кубики хлеба с тыквенными семечками на сковороде и подавайте с супом.']},
   items:[
    {n:'Тыква',q:'350 г',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Бульон овощной',q:'250 мл',g:'grocery'},{n:'Сливки',q:'50 мл',g:'dairy'},
    {n:'Масло оливковое',q:'1 ст. л.',g:'grocery'},{n:'Хлеб',q:'2 ломтик',g:'grocery'},
    {n:'Семечки тыквенные',q:'1 ст. л.',g:'grocery'}]},

  {id:'fruitplate', cat:'fruits', name:'Фруктовая тарелка', img:'fruitplate.webp', time:'10 мин',
   desc:'Яблоки, груша, апельсин и виноград — красиво и без хлопот.',
   items:[
    {n:'Яблоки',q:'1 шт',g:'sweets'},{n:'Груша',q:'1 шт',g:'sweets'},
    {n:'Апельсин',q:'1 шт',g:'sweets'},{n:'Виноград',q:'100 г',g:'sweets'}]},

  {id:'bakedapple', cat:'fruits', name:'Яблоки с мёдом и корицей', img:'bakedapple.webp', time:'25 мин',
   desc:'Тёплый десерт: яблоки, мёд, корица и орехи.',
   items:[
    {n:'Яблоки',q:'2 шт',g:'sweets'},{n:'Мёд',q:'2 ч. л.',g:'grocery'},
    {n:'Корица',q:'1 ч. л.',g:'grocery'},{n:'Орехи',q:'20 г',g:'grocery'}]},

  {id:'grapes', cat:'fruits', name:'Виноград', img:'grapes.webp', time:'5 мин',
   desc:'Просто свежий виноград к сыру и сладостям.',
   items:[{n:'Виноград',q:'200 г',g:'sweets'}]},

  {id:'mandarin', cat:'fruits', name:'Мандарины', img:'mandarin.webp', time:'2 мин',
   desc:'Главный новогодний фрукт, просто на тарелке.',
   items:[{n:'Мандарины',q:'4 шт',g:'sweets'}]},

  {id:'truffles', cat:'sweets', name:'Шоколадные трюфели', img:'truffles.webp', time:'15 мин + охлаждение',
   desc:'Шоколад, сгущёнка и миндаль. Вкуснее, чем кажется по составу.',
   recipe:{source:{name:'BBC Good Food · Chocolate truffles',url:'https://www.bbcgoodfood.com/recipes/chocolate-truffles'},
     note:'Оригинал на 16 трюфелей. Количества адаптированы на 4 штуки, способ — по источнику.',
     steps:[
      'Растопите шоколад в миске над кастрюлей с кипящей водой.',
      'Добавьте сгущённое молоко, крошки, молотый миндаль и сахарную пудру, перемешайте.',
      'Скатайте влажные руки шарики размером с грецкий орех и уберите в холодильник.',
      'Когда масса схватится, обваляйте трюфели в какао или сахарной пудре.']},
   items:[
    {n:'Шоколад',q:'25 г',g:'grocery'},{n:'Молоко сгущённое',q:'20 мл',g:'dairy'},
    {n:'Крошки бисквитные',q:'25 г',g:'grocery'},{n:'Миндаль молотый',q:'15 г',g:'grocery'},
    {n:'Сахарная пудра',q:'25 г',g:'grocery'},{n:'Какао для обсыпки',q:'1 ч. л.',g:'grocery'}]},

  {id:'brownie', cat:'sweets', name:'Брауни', img:'brownie.webp', time:'35 мин',
   desc:'Плотный шоколадный кекс с тонкой хрустящей корочкой.',
   items:[
    {n:'Шоколад',q:'100 г',g:'grocery'},{n:'Масло сливочное',q:'80 г',g:'dairy'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Сахар',q:'100 г',g:'grocery'},
    {n:'Мука',q:'60 г',g:'grocery'},{n:'Какао',q:'1 ст. л.',g:'grocery'}]},

  {id:'cookies', cat:'sweets', name:'Печенье с шоколадной крошкой', img:'cookies.webp', time:'25 мин',
   desc:'Классическое печенье к какао и чаю.',
   items:[
    {n:'Мука',q:'120 г',g:'grocery'},{n:'Масло сливочное',q:'60 г',g:'dairy'},
    {n:'Яйцо',q:'1 шт',g:'dairy'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Шоколадная крошка',q:'50 г',g:'grocery'}]},

  {id:'croissant', cat:'bakery', name:'Круассаны', img:'croissant.webp', time:'10 мин',
   desc:'Готовые круассаны — чуть подогреть и подать.',
   items:[{n:'Круассаны',q:'4 шт',g:'grocery'}]},

  {id:'applepie', cat:'bakery', name:'Яблочный пирог', img:'applepie.webp', time:'45 мин',
   desc:'Слоёное тесто, яблоки, сахар и корица.',
   items:[
    {n:'Яблоки',q:'3 шт',g:'sweets'},{n:'Тесто слоёное',q:'200 г',g:'grocery'},
    {n:'Сахар',q:'2 ст. л.',g:'grocery'},{n:'Корица',q:'1 ч. л.',g:'grocery'}]},

  {id:'cheeseplate', cat:'cheese', name:'Сырная тарелка', img:'cheeseplate.webp', time:'10 мин',
   desc:'Твёрдый сыр, сыр с плесенью, мёд, орехи и груша.',
   items:[
    {n:'Сыр твёрдый',q:'80 г',g:'dairy'},{n:'Сыр с плесенью',q:'60 г',g:'dairy'},
    {n:'Мёд',q:'1 ст. л.',g:'grocery'},{n:'Орехи',q:'30 г',g:'grocery'},
    {n:'Груша',q:'1 шт',g:'sweets'}]},

  {id:'muffin', cat:'bakery', name:'Пироженки / маффины', img:'muffin.webp', time:'5 мин',
   desc:'К чаю и какао — 4 штуки на двоих.',
   items:[{n:'Маффины',q:'4 шт',g:'grocery'}]},

  {id:'cola', cat:'drinks', name:'Кола', img:'cola.webp', time:'2 мин',
   desc:'Классическая газировка со льдом.',
   items:[{n:'Кола',q:'1 л',g:'drinks'},{n:'Лёд',q:'200 г',g:'drinks'}]},

  {id:'juice', cat:'drinks', name:'Сок', img:'juice.webp', time:'2 мин',
   desc:'Апельсиновый сок — нейтральный вариант для стола.',
   items:[{n:'Сок апельсиновый',q:'1 л',g:'drinks'}]},

  {id:'lime', cat:'drinks', name:'Лайм фреш', img:'lemonade.webp', time:'5 мин',
   desc:'Свежий лайм, вода, немного сахара и лёд.',
   items:[
    {n:'Лайм',q:'2 шт',g:'veg'},{n:'Вода',q:'200 мл',g:'drinks'},
    {n:'Сахар',q:'1 ст. л.',g:'grocery'},{n:'Лёд',q:'100 г',g:'drinks'}]},

  {id:'cocoa', cat:'drinks', name:'Какао со сливками', img:'cocoa.webp', time:'5 мин',
   desc:'Маккофе в пакетиках, горячее молоко и сливки.',
   items:[
    {n:'Какао Маккофе',q:'4 пакетик',g:'drinks'},{n:'Молоко',q:'300 мл',g:'dairy'},
    {n:'Сливки',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ч. л.',g:'grocery'}]},

  /* ---- кухни народов России ---- */
  {id:'echpochmak', cat:'bakery', cuisine:['tatar'], name:'Эчпочмак', img:'echpochmak.webp', time:'50 мин',
   desc:'Татарский треугольный пирожок с говядиной и картошкой.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Говядина',q:'150 г',g:'meat'},
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Яйцо',q:'1 шт',g:'dairy'}]},

  {id:'kystybyi', cat:'bakery', cuisine:['tatar'], name:'Кыстыбый', img:'kystybyi.webp', time:'30 мин',
   desc:'Тонкая татарская лепёшка с картофельным пюре и маслом.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Картофель',q:'3 шт',g:'veg'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Масло сливочное',q:'30 г',g:'dairy'}]},

  {id:'gubadia', cat:'bakery', cuisine:['tatar'], name:'Губадия', img:'gubadia.webp', time:'70 мин',
   desc:'Праздничный татарский пирог: мясо, рис, изюм, курага и яйцо.',
   items:[{n:'Тесто слоёное',q:'300 г',g:'grocery'},{n:'Фарш',q:'200 г',g:'meat'},
    {n:'Рис',q:'100 г',g:'grocery'},{n:'Изюм',q:'50 г',g:'sweets'},{n:'Курага',q:'50 г',g:'sweets'},
    {n:'Яйца',q:'2 шт',g:'dairy'}]},

  {id:'belesh', cat:'bakery', cuisine:['tatar','bashkir'], name:'Белёш', img:'belesh.webp', time:'60 мин',
   desc:'Круглый пирог с мясом и картошкой — и татарский, и башкирский стол.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Говядина',q:'200 г',g:'meat'},
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Бульон',q:'100 мл',g:'grocery'}]},

  {id:'chakchak', cat:'sweets', cuisine:['tatar'], name:'Чак-чак', img:'chakchak.webp', time:'40 мин',
   desc:'Жареные шарики из теста, снованные в мёд — главная татарская сладость.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Мёд',q:'150 г',g:'grocery'},{n:'Сахар',q:'50 г',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'shulpa', cat:'soups', cuisine:['tatar'], name:'Шулпа', img:'shulpa.webp', time:'70 мин',
   desc:'Татарский мясной суп с картошкой и лапшой.',
   items:[{n:'Говядина',q:'200 г',g:'meat'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Лапша',q:'50 г',g:'grocery'}]},

  {id:'baursak', cat:'bakery', cuisine:['bashkir','kalmyk'], name:'Баурсак', img:'baursak.webp', time:'30 мин',
   desc:'Пышные жареные шарики из теста — башкирская и калмыцкая закуска.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ст. л.',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'kumys', cat:'drinks', cuisine:['bashkir'], name:'Кумыс', img:'kumys.webp', time:'2 мин',
   desc:'Напиток из кобыльего молока — лёгкая кислинка и хмель.',
   items:[{n:'Кумыс',q:'500 мл',g:'drinks'}]},

  {id:'khinkal', cat:'hot', cuisine:['caucasus'], name:'Хинкал', img:'khinkal.webp', time:'60 мин',
   desc:'Дагестанские галушки с мясным соусом и чесноком.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Говядина',q:'200 г',g:'meat'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Помидоры',q:'2 шт',g:'veg'},{n:'Чеснок',q:'2 зубчик',g:'veg'}]},

  {id:'osetian', cat:'bakery', cuisine:['caucasus'], name:'Осетинский пирог', img:'osetian.webp', time:'50 мин',
   desc:'Круглый пирог с сыром и зеленью — осетинская классика.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Сыр твёрдый',q:'200 г',g:'dairy'},
    {n:'Зелень',q:'1 пучок',g:'veg'},{n:'Масло сливочное',q:'30 г',g:'dairy'}]},

  {id:'zhizhig', cat:'hot', cuisine:['caucasus'], name:'Жижиг-галнаш', img:'zhizhig.webp', time:'80 мин',
   desc:'Чеченское блюдо из кусков мяса с рисом и томатным соусом.',
   items:[{n:'Говядина',q:'250 г',g:'meat'},{n:'Рис',q:'100 г',g:'grocery'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Помидоры',q:'2 шт',g:'veg'},{n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'adyghe', cat:'cheese', cuisine:['caucasus'], name:'Адыгейский сыр', img:'adyghe.webp', time:'5 мин',
   desc:'Мягкий сыр с нежной кислинкой, с зеленью и хлебом.',
   items:[{n:'Сыр адыгейский',q:'150 г',g:'dairy'},{n:'Зелень',q:'1 пучок',g:'veg'},
    {n:'Хлеб',q:'2 ломтик',g:'grocery'}]},

  {id:'ukha', cat:'soups', cuisine:['pomor'], name:'Поморская уха', img:'ukha.webp', time:'45 мин',
   desc:'Прозрачный суп из белой рыбы с картошкой и зеленью.',
   items:[{n:'Рыба белая',q:'300 г',g:'meat'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Вода',q:'700 мл',g:'drinks'},{n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'kalitki', cat:'bakery', cuisine:['pomor'], name:'Калитки', img:'kalitki.webp', time:'45 мин',
   desc:'Поморские открытые пирожки с рыбой, картошкой или грибами.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Рыба белая',q:'150 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Картофель',q:'1 шт',g:'veg'},
    {n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'stroganina', cat:'snacks', cuisine:['pomor','siberian'], name:'Строганина', img:'stroganina.webp', time:'10 мин',
   desc:'Тонкие ломтики свежемороженой белой рыбы с солью и лимоном.',
   items:[{n:'Рыба белая',q:'200 г',g:'meat'},{n:'Лимон',q:'0.5 шт',g:'veg'},
    {n:'Соль',q:'1 ч. л.',g:'grocery'},{n:'Перец',q:'0.5 ч. л.',g:'grocery'}]},

  {id:'pelmeni', cat:'hot', cuisine:['siberian'], name:'Сибирские пельмени', img:'pelmeni.webp', time:'45 мин',
   desc:'Пельмени со сметаной — сибирский вариант домашнего ужина.',
   items:[{n:'Тесто для пельменей',q:'300 г',g:'grocery'},{n:'Фарш',q:'250 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'3 ст. л.',g:'dairy'}]},

  {id:'pinenuts', cat:'snacks', cuisine:['siberian'], name:'Кедровые орехи', img:'pinenuts.webp', time:'2 мин',
   desc:'Сибирская закуска к чаю и какао.',
   items:[{n:'Орехи кедровые',q:'80 г',g:'sweets'}]},

  {id:'bortsog', cat:'sweets', cuisine:['kalmyk'], name:'Борцог', img:'bortsog.webp', time:'30 мин',
   desc:'Калмыцкие хрустящие оладьи, похожие на баурсак.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ч. л.',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'jomba', cat:'drinks', cuisine:['kalmyk','buryat'], name:'Джомба', img:'jomba.webp', time:'10 мин',
   desc:'Калмыцкий и бурятский чай с молоком, солью и маслом.',
   items:[{n:'Чай зелёный',q:'2 ч. л.',g:'grocery'},{n:'Молоко',q:'300 мл',g:'dairy'},
    {n:'Вода',q:'200 мл',g:'drinks'},{n:'Соль',q:'1 ч. л.',g:'grocery'},
    {n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'khuushuur', cat:'hot', cuisine:['buryat'], name:'Хуушур', img:'khuushuur.webp', time:'50 мин',
   desc:'Бурятские вареники с мясом, подаются со сметаной.',
   items:[{n:'Тесто для пельменей',q:'300 г',g:'grocery'},{n:'Говядина',q:'200 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'2 ст. л.',g:'dairy'}]},

  /* ---- новогодняя классика ---- */
  {id:'vinaigrette', cat:'salads', name:'Винегрет', img:'vinaigrette.webp', time:'25 мин',
   desc:'Свёкла, картофель, морковь, квашеная капуста и горошек под маслом.',
   items:[{n:'Свёкла',q:'1 шт',g:'veg'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Капуста квашеная',q:'3 ст. л.',g:'grocery'},
    {n:'Горошек консервированный',q:'3 ст. л.',g:'grocery'},{n:'Масло оливковое',q:'2 ст. л.',g:'grocery'}]},

  {id:'crabsalad', cat:'salads', name:'Салат с крабовыми палочками', img:'crabsalad.webp', time:'20 мин',
   desc:'Крабовые палочки, яйца, сыр и огурцы с майонезом.',
   items:[{n:'Крабовые палочки',q:'150 г',g:'meat'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Сыр твёрдый',q:'60 г',g:'dairy'},{n:'Огурцы',q:'1 шт',g:'veg'},
    {n:'Майонез',q:'2 ст. л.',g:'grocery'}]},

  {id:'sauerkraut', cat:'salads', name:'Квашеная капуста с луком', img:'sauerkraut.webp', time:'10 мин',
   desc:'Классическая кислая закуска с луком и подсолнечным маслом.',
   items:[{n:'Капуста квашеная',q:'200 г',g:'grocery'},{n:'Лук',q:'0.5 шт',g:'veg'},
    {n:'Масло растительное',q:'1 ст. л.',g:'grocery'},{n:'Сахар',q:'0.5 ч. л.',g:'grocery'}]},

  {id:'beetroot', cat:'salads', name:'Свёкла с грецким орехом', img:'beetroot.webp', time:'20 мин',
   desc:'Отварная свёкла, грецкий орех и сметана.',
   items:[{n:'Свёкла',q:'2 шт',g:'veg'},{n:'Орехи грецкие',q:'40 г',g:'sweets'},
    {n:'Сметана',q:'2 ст. л.',g:'dairy'},{n:'Чеснок',q:'1 зубчик',g:'veg'}]},

  {id:'sprats', cat:'snacks', name:'Бутерброды с килькой', img:'sprats.webp', time:'10 мин',
   desc:'Хлеб, масло и килька в томате — узнаваемая новогодняя закуска.',
   items:[{n:'Хлеб',q:'4 ломтик',g:'grocery'},{n:'Масло сливочное',q:'20 г',g:'dairy'},
    {n:'Килька в томате',q:'100 г',g:'meat'},{n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'shrimp', cat:'snacks', name:'Креветки на блюде', img:'shrimp.webp', time:'15 мин',
   desc:'Отварные креветки с лимоном и зеленью.',
   items:[{n:'Креветки',q:'200 г',g:'meat'},{n:'Лимон',q:'0.5 шт',g:'veg'},
    {n:'Зелень',q:'1 пучок',g:'veg'},{n:'Соль',q:'1 ч. л.',g:'grocery'}]},

  {id:'hummus', cat:'snacks', name:'Хумус', img:'hummus.webp', time:'15 мин',
   desc:'Нутовый пюре с tahini, лимоном и оливковым маслом.',
   items:[{n:'Нут',q:'150 г',g:'grocery'},{n:'Паста тахини',q:'2 ст. л.',g:'grocery'},
    {n:'Лимон',q:'0.5 шт',g:'veg'},{n:'Масло оливковое',q:'1 ст. л.',g:'grocery'},
    {n:'Чеснок',q:'1 зубчик',g:'veg'}]},

  {id:'olives', cat:'snacks', name:'Оливки и маслины', img:'olives.webp', time:'5 мин',
   desc:'Маленькая тарелочка к сыру и нарезке.',
   items:[{n:'Оливки',q:'60 г',g:'grocery'},{n:'Маслины',q:'60 г',g:'grocery'}]},

  {id:'sandwich', cat:'snacks', name:'Бутерброды с сыром и колбасой', img:'sandwich.webp', time:'10 мин',
   desc:'Простые бутерброды, которые всегда уходят первыми.',
   items:[{n:'Хлеб',q:'4 ломтик',g:'grocery'},{n:'Сыр твёрдый',q:'60 г',g:'dairy'},
    {n:'Колбаска',q:'80 г',g:'meat'},{n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'lasagna', cat:'hot', name:'Лазанья', img:'lasagna.webp', time:'60 мин',
   desc:'Слои теста, фарш, томатный соус, белый соус и сыр.',
   items:[{n:'Листы лазаньи',q:'6 шт',g:'grocery'},{n:'Фарш',q:'200 г',g:'meat'},
    {n:'Соус томатный',q:'150 г',g:'grocery'},{n:'Соус белый',q:'100 г',g:'dairy'},
    {n:'Сыр твёрдый',q:'80 г',g:'dairy'}]},

  {id:'turkey', cat:'hot', name:'Запечённая индейка', img:'turkey.webp', time:'90 мин',
   desc:'Филе индейки в фольге с овощами и специями.',
   items:[{n:'Филе индейки',q:'300 г',g:'meat'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'goose', cat:'hot', name:'Гусь с яблоками', img:'goose.webp', time:'120 мин',
   desc:'Праздничное запечённое блюдо с кислыми яблоками.',
   items:[{n:'Гусь',q:'400 г',g:'meat'},{n:'Яблоки',q:'2 шт',g:'sweets'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'stuffedpepper', cat:'hot', name:'Фаршированный перец', img:'stuffedpepper.webp', time:'60 мин',
   desc:'Перцы с мясом, рисом и томатным соусом.',
   items:[{n:'Перец болгарский',q:'2 шт',g:'veg'},{n:'Фарш',q:'150 г',g:'meat'},
    {n:'Рис',q:'50 г',g:'grocery'},{n:'Помидоры',q:'2 шт',g:'veg'},
    {n:'Лук',q:'0.5 шт',g:'veg'}]},

  {id:'meatballs', cat:'hot', name:'Тефтели в соусе', img:'meatballs.webp', time:'45 мин',
   desc:'Маленькие мясные шарики в томатно-сливочном соусе.',
   items:[{n:'Фарш',q:'200 г',g:'meat'},{n:'Рис',q:'30 г',g:'grocery'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Соус томатный',q:'100 г',g:'grocery'},
    {n:'Сливки',q:'50 мл',g:'dairy'}]},

  {id:'mushrooms', cat:'hot', name:'Шампиньоны в сметане', img:'mushrooms.webp', time:'25 мин',
   desc:'Грибы, обжаренные со луком и тушёные в сметане.',
   items:[{n:'Шампиньоны',q:'200 г',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Сметана',q:'3 ст. л.',g:'dairy'},{n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'pilaf', cat:'hot', name:'Плов', img:'pilaf.webp', time:'60 мин',
   desc:'Рис с мясом, морковью и луком.',
   items:[{n:'Рис',q:'150 г',g:'grocery'},{n:'Говядина',q:'150 г',g:'meat'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Масло растительное',q:'2 ст. л.',g:'grocery'}]},

  {id:'mash', cat:'hot', name:'Картофельное пюре', img:'mash.webp', time:'30 мин',
   desc:'Нежное пюре с молоком и сливочным маслом.',
   items:[{n:'Картофель',q:'4 шт',g:'veg'},{n:'Молоко',q:'100 мл',g:'dairy'},
    {n:'Масло сливочное',q:'30 г',g:'dairy'},{n:'Соль',q:'1 ч. л.',g:'grocery'}]},

  {id:'stew', cat:'hot', name:'Овощное рагу', img:'stew.webp', time:'40 мин',
   desc:'Кабачок, морковь, картофель и лук, тушёные вместе.',
   items:[{n:'Кабачок',q:'1 шт',g:'veg'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Масло оливковое',q:'2 ст. л.',g:'grocery'}]},

  {id:'napoleon', cat:'sweets', name:'Торт Наполеон', img:'napoleon.webp', time:'90 мин',
   desc:'Слоёное тесто и заварной крем — новогодняя классика.',
   items:[{n:'Тесто слоёное',q:'400 г',g:'grocery'},{n:'Молоко',q:'300 мл',g:'dairy'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Сахар',q:'100 г',g:'grocery'},
    {n:'Масло сливочное',q:'100 г',g:'dairy'}]},

  {id:'honeycake', cat:'sweets', name:'Медовик', img:'honeycake.webp', time:'90 мин',
   desc:'Медовые коржи со сметанным кремом.',
   items:[{n:'Мука',q:'250 г',g:'grocery'},{n:'Мёд',q:'100 г',g:'grocery'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Сметана',q:'200 г',g:'dairy'},
    {n:'Сахар',q:'100 г',g:'grocery'}]},

  {id:'gingerbread', cat:'sweets', name:'Пряники', img:'gingerbread.webp', time:'40 мин',
   desc:'Мягкие пряники с корицей и мёдом.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Мёд',q:'60 г',g:'grocery'},
    {n:'Сахар',q:'60 г',g:'grocery'},{n:'Корица',q:'1 ч. л.',g:'grocery'},
    {n:'Яйцо',q:'1 шт',g:'dairy'}]},

  {id:'waffle', cat:'sweets', name:'Вафли', img:'waffle.webp', time:'25 мин',
   desc:'Хрустящие вафли к чаю и какао.',
   items:[{n:'Мука',q:'150 г',g:'grocery'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Масло сливочное',q:'50 г',g:'dairy'}]},

  {id:'eclair', cat:'sweets', name:'Эклеры', img:'eclair.webp', time:'60 мин',
   desc:'Заварные пирожные с кремом и глазурью.',
   items:[{n:'Мука',q:'120 г',g:'grocery'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Молоко',q:'150 мл',g:'dairy'},{n:'Масло сливочное',q:'50 г',g:'dairy'},
    {n:'Сахар',q:'50 г',g:'grocery'}]},

  {id:'cheesecake', cat:'sweets', name:'Чизкейк', img:'cheesecake.webp', time:'70 мин',
   desc:'Сырный десерт на песочной основе.',
   items:[{n:'Сыр сливочный',q:'200 г',g:'dairy'},{n:'Печенье',q:'100 г',g:'grocery'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Масло сливочное',q:'40 г',g:'dairy'}]},

  {id:'tiramisu', cat:'sweets', name:'Тирамису', img:'tiramisu.webp', time:'40 мин',
   desc:'Кофейный десерт с маскарпоне и савоярди.',
   items:[{n:'Сыр маскарпоне',q:'150 г',g:'dairy'},{n:'Савоярди',q:'100 г',g:'grocery'},
    {n:'Кофе',q:'100 мл',g:'drinks'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Сахар',q:'50 г',g:'grocery'}]},

  {id:'syrniki', cat:'sweets', name:'Сырники со сметаной', img:'syrniki.webp', time:'25 мин',
   desc:'Творожные оладьи — сладкий финал вечера.',
   items:[{n:'Творог',q:'200 г',g:'dairy'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Мука',q:'60 г',g:'grocery'},{n:'Сахар',q:'2 ст. л.',g:'grocery'},
    {n:'Сметана',q:'2 ст. л.',g:'dairy'}]},

  {id:'cupcake', cat:'bakery', name:'Кекс с изюмом', img:'cupcake.webp', time:'50 мин',
   desc:'Домашний кекс к чаю и какао.',
   items:[{n:'Мука',q:'150 г',g:'grocery'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Сахар',q:'100 г',g:'grocery'},{n:'Изюм',q:'50 г',g:'sweets'},
    {n:'Масло сливочное',q:'80 г',g:'dairy'}]},

  {id:'kissel', cat:'drinks', name:'Кисель', img:'kissel.webp', time:'20 мин',
   desc:'Густой ягодный напиток из клюквы или малины.',
   items:[{n:'Ягоды',q:'150 г',g:'sweets'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Крахмал',q:'2 ст. л.',g:'grocery'},{n:'Вода',q:'500 мл',g:'drinks'}]},

  {id:'compote', cat:'drinks', name:'Компот', img:'compote.webp', time:'25 мин',
   desc:'Сухофрукты, залитые горячей водой.',
   items:[{n:'Сухофрукты',q:'100 г',g:'sweets'},{n:'Сахар',q:'50 г',g:'grocery'},
    {n:'Вода',q:'700 мл',g:'drinks'}]},

  {id:'mors', cat:'drinks', name:'Морс', img:'mors.webp', time:'15 мин',
   desc:'Клюквенный морс — свежий и кислый.',
   items:[{n:'Клюква',q:'150 г',g:'sweets'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Вода',q:'600 мл',g:'drinks'}]},

  {id:'mulled', cat:'drinks', name:'Глинтвейн', img:'mulled.webp', time:'20 мин',
   desc:'Красное вино с корицей, гвоздикой и цедрой.',
   items:[{n:'Вино красное',q:'250 мл',g:'drinks'},{n:'Корица',q:'1 палочка',g:'grocery'},
    {n:'Гвоздика',q:'2 шт',g:'grocery'},{n:'Лимон',q:'0.5 шт',g:'veg'},
    {n:'Сахар',q:'1 ст. л.',g:'grocery'}]},

  {id:'coffee', cat:'drinks', name:'Кофе', img:'coffee.webp', time:'5 мин',
   desc:'Чашка кофе после всех блюд.',
   items:[{n:'Кофе молотый',q:'20 г',g:'drinks'},{n:'Вода',q:'200 мл',g:'drinks'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ч. л.',g:'grocery'}]},

  {id:'tea', cat:'drinks', name:'Чай', img:'tea.webp', time:'5 мин',
   desc:'Чёрный или зелёный чай к десертам.',
   items:[{n:'Чай',q:'2 ч. л.',g:'grocery'},{n:'Вода',q:'400 мл',g:'drinks'},
    {n:'Сахар',q:'1 ч. л.',g:'grocery'},{n:'Лимон',q:'0.5 шт',g:'veg'}]},
];

/* Рецепты из recipes.js: не перезаписывают уже встроенные. */
if (typeof RECIPES !== 'undefined') {
  DISHES.forEach(d => { if (!d.recipe && RECIPES[d.id]) d.recipe = RECIPES[d.id]; });
}

const BASE_IDS = ['olivie','caesar','cheese','carrot','tomato','caviar','skewers','sausage','hotchicken','mandarin','muffin','cola','juice','lime','cocoa'];
const PRESETS = [
  {id:'final', name:'Базовый стол', focus:'База', desc:'Классический новогодний стол на двоих', ids:BASE_IDS},
  {id:'balanced', name:'Сбалансированный стол', focus:'Баланс',
   desc:'Два салата, две закуски, горячее, фрукты, десерт и два напитка — без перегруза.',
   ids:['olivie','greek','caviar','tomato','hotchicken','mandarin','truffles','mors','cocoa']},
  {id:'classic', name:'Новогодняя классика', focus:'Классика', desc:'Винегрет, запечённое, Наполеон, морс и компот',
   ids:['vinaigrette','crabsalad','sauerkraut','beetroot','sprats','shrimp','olives','lasagna','turkey','stuffedpepper','mash','napoleon','honeycake','gingerbread','mors','compote','coffee']},
  {id:'light', name:'Лёгкий стол', focus:'Лёгкий',
   desc:'Овощи, рыба и суп вместо тяжёлого горячего: свежо и спокойно.',
   ids:['greek','beetroot','shrimp','hummus','pumpkinsoup','fruitplate','bakedapple','lime','tea']},
  {id:'hearty', name:'Сытный ужин', focus:'Сытный',
   desc:'Мясо, картофель и плотные салаты для тех, кто любит поесть основательно.',
   ids:['olivie','herring','sausage','sandwich','lasagna','mash','honeycake','compote','coffee']},
  {id:'quick', name:'Быстрый стол', focus:'Без готовки',
   desc:'Готовые закуски, сыр, фрукты и сладости — минимум времени на кухне.',
   ids:['crabsalad','sauerkraut','caviar','salmon','sprats','cheeseplate','olives','mandarin','cookies','juice','cola']},
  {id:'fish', name:'Рыбный стол', focus:'Рыбный',
   desc:'Сельдь, креветки, икра и уха — морская линия без случайных блюд.',
   ids:['herring','crabsalad','caviar','salmon','shrimp','sprats','ukha','mandarin','gingerbread','mors','tea']},
  {id:'meat', name:'Мясной стол', focus:'Мясной',
   desc:'Шашлычки, нарезка, индейка и тефтели с десертом и глинтвейном.',
   ids:['caesar','vinaigrette','skewers','sausage','turkey','meatballs','napoleon','mulled','coffee']},
  {id:'veg', name:'Вегетарианский стол', focus:'Без мяса',
   desc:'Овощи, грибы, сыр и сладости — полноценный стол без мясных блюд.',
   ids:['greek','beetroot','hummus','tomato','olives','mushrooms','stew','fruitplate','honeycake','mors']},
  {id:'family', name:'Семейный стол', focus:'Для всех',
   desc:'Мягкие вкусы, знакомые блюда и сладости, которые подходят и детям, и взрослым.',
   ids:['olivie','carrot','tomato','caviar','meatballs','mash','mandarin','cupcake','cocoa','juice']},
  {id:'grazing', name:'Закуски и напитки', focus:'Фуршет', desc:'Сидим, перекусываем, не готовим',
   ids:['tomato','caviar','skewers','sausage','mandarin','muffin','cola','juice','lime','cocoa']},
  {id:'dinner', name:'Салаты и горячее', focus:'Основной', desc:'Основной стол без мелочей',
   ids:['olivie','caesar','cheese','carrot','hotchicken','greek','pumpkinsoup','cola','juice']},
  {id:'sweet', name:'Сладкий стол', focus:'Десерт', desc:'Фрукты, десерты, выпечка и какао',
   ids:['fruitplate','bakedapple','grapes','mandarin','truffles','brownie','cookies','croissant','applepie','cheeseplate','cocoa']},
  {id:'feast', name:'Большой стол', focus:'Всё сразу', desc:'Всё, что есть в конструкторе', ids:DISHES.map(d=>d.id)},
];

const CUISINE_NAMES = {
  tatar:'Татарская кухня', bashkir:'Башкирская кухня', caucasus:'Кавказская кухня',
  pomor:'Поморская кухня', siberian:'Сибирская кухня', kalmyk:'Калмыцкая кухня',
  buryat:'Бурятская кухня'
};
const CUISINE_SHORT = {
  tatar:'Татарская', bashkir:'Башкирская', caucasus:'Кавказская', pomor:'Поморская',
  siberian:'Сибирская', kalmyk:'Калмыцкая', buryat:'Бурятская'
};

const CUISINES = [
  {id:'tatar',    name:'Татарский Новый год', desc:'Эчпочмак, кыстыбый, губадия, белёш, чак-чак и шулпа'},
  {id:'bashkir',  name:'Башкирский стол',     desc:'Белёш, баурсак и кумыс — сытно и по-домашнему'},
  {id:'caucasus', name:'Кавказский стол',     desc:'Дагестан, Осетия, Чечня и Адыгея в одном меню'},
  {id:'pomor',    name:'Поморский стол',      desc:'Уха, калитки и строганина из белой рыбы'},
  {id:'siberian', name:'Сибирский стол',      desc:'Пельмени, строганина и кедровые орехи'},
  {id:'kalmyk',   name:'Калмыцкий стол',      desc:'Борцог, баурсак и чай джомба'},
  {id:'buryat',   name:'Бурятский стол',      desc:'Хуушур и джомба — просто и по-степному'},
  {id:'all',      name:'Вся Россия',          desc:'Все национальные блюда конструктора сразу'},
];

/* ---------- state ---------- */
const LS_SELECTED = 'ny2026-v3-selected';
const LS_CHECKED  = 'ny2026-v3-checked';
const LS_PERSONS  = 'ny2026-v3-persons';
const LS_FILTERS  = 'ny2026-v3-filters';
const PERSON_OPTIONS = [1,2,3,4,6,8];
const byId = Object.fromEntries(DISHES.map(d=>[d.id,d]));

function load(key, fallback){
  try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch{ return fallback; }
}
function save(key,val){ try{ localStorage.setItem(key,JSON.stringify(val)); }catch{} }

let selected = new Set(load(LS_SELECTED, BASE_IDS).filter(id=>byId[id]));
let checked = new Set(load(LS_CHECKED, []));
let persons = load(LS_PERSONS, 2);
if(!PERSON_OPTIONS.includes(persons)) persons = 2;
const ALL_CUISINE_IDS = Object.keys(CUISINE_NAMES);
const FILTER_DEFAULTS = {
  cats: CATS.map(c=>c.id),
  cuisines: ALL_CUISINE_IDS,
  showNational: true,
  hideSelected: false,
  recipesOnly: false
};
function loadFilters(){
  const raw=load(LS_FILTERS,{})||{};
  const cats=Array.isArray(raw.cats) ? raw.cats.filter(id=>FILTER_DEFAULTS.cats.includes(id)) : FILTER_DEFAULTS.cats;
  const cuisines=Array.isArray(raw.cuisines) ? raw.cuisines.filter(id=>ALL_CUISINE_IDS.includes(id)) : FILTER_DEFAULTS.cuisines;
  return {
    cats:new Set(cats),
    cuisines:new Set(cuisines),
    showNational:typeof raw.showNational==='boolean' ? raw.showNational : true,
    hideSelected:typeof raw.hideSelected==='boolean' ? raw.hideSelected : false,
    recipesOnly:typeof raw.recipesOnly==='boolean' ? raw.recipesOnly : false
  };
}
const initialFilters=loadFilters();
let visibleCats=initialFilters.cats;
let visibleCuisines=initialFilters.cuisines;
let showNational=initialFilters.showNational;
let hideSelected=initialFilters.hideSelected;
let recipesOnly=initialFilters.recipesOnly;
let tableMode='selected';

function saveFilters(){
  save(LS_FILTERS,{
    cats:[...visibleCats], cuisines:[...visibleCuisines],
    showNational, hideSelected, recipesOnly
  });
}
function dishVisible(d){
  if(recipesOnly && !d.recipe) return false;
  if(hideSelected && selected.has(d.id)) return false;
  if(!visibleCats.has(d.cat)) return false;
  if(d.cuisine) return showNational && d.cuisine.some(c=>visibleCuisines.has(c));
  return true;
}
function resetFilters(){
  visibleCats=new Set(FILTER_DEFAULTS.cats);
  visibleCuisines=new Set(FILTER_DEFAULTS.cuisines);
  showNational=true; hideSelected=false; recipesOnly=false;
  saveFilters();
}

const $ = s => document.querySelector(s);
const icon = (id,cls='ic') => `<svg class="${cls}"><use href="${id.startsWith('#')?id:'#'+id}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function plural(n,unit){
  if(!['зубчик','ломтик','пакетик','пучок'].includes(unit)) return unit;
  const n10=n%10, n100=n%100;
  if(n10===1 && n100!==11) return unit;
  if(n10>=2 && n10<=4 && (n100<12||n100>14)) return unit+'а';
  return unit+'ов';
}
function fmt(n){
  const r=Math.round(n*100)/100;
  const whole=Math.floor(r), frac=Math.round((r-whole)*100);
  const map={25:'¼',50:'½',75:'¾'};
  if(frac===0) return String(whole);
  if(map[frac]) return whole ? `${whole} ${map[frac]}` : map[frac];
  return String(r).replace('.',',');
}
function parseQty(q){
  const m=String(q).trim().match(/^([\d.,]+)\s*(.*)$/);
  return m ? {num:parseFloat(m[1].replace(',','.')),unit:m[2].trim()} : {num:1,unit:String(q).trim()};
}
function scale(num,unit){
  const n=num*persons/2;
  return (unit==='г'||unit==='мл') ? Math.round(n) : n;
}
function displayQty(q){
  const {num,unit}=parseQty(q);
  const n=scale(num,unit);
  return `${fmt(n)} ${plural(n,unit)}`;
}

/* ---------- snow ---------- */
(function makeSnow(){
  let html='';
  for(let i=0;i<16;i++){
    const left=(Math.random()*100).toFixed(1), size=(7+Math.random()*7).toFixed(0);
    const dur=(22+Math.random()*24).toFixed(1), delay=(-Math.random()*40).toFixed(1);
    const drift=(Math.random()*120-60).toFixed(0)+'px';
    html+=`<span class="snowflake" style="left:${left}%;--s:${size}px;--d:${dur}s;--delay:${delay}s;--drift:${drift}">${icon('#i-snow')}</span>`;
  }
  $('#snowfall').innerHTML=html;
})();

/* ---------- persons ---------- */
function renderPersons(){
  $('#personBtns').innerHTML=PERSON_OPTIONS.map(n=>
    `<button class="person-btn ${persons===n?'active':''}" data-person="${n}" type="button">${n}</button>`).join('');
  $('#personBadge').textContent=`${persons} ${persons===1?'персона':(persons<5?'персоны':'персон')}`;
  $('#countSub').textContent=`порции рассчитаны на ${persons} ${persons===1?'персону':(persons<5?'персоны':'персон')}`;
}

/* ---------- presets ---------- */
function isPresetActive(p){ return selected.size===p.ids.length && p.ids.every(id=>selected.has(id)); }
function presetBalance(p){
  const counts={};
  p.ids.forEach(id=>{ const d=byId[id]; if(d) counts[d.cat]=(counts[d.cat]||0)+1; });
  const names={salads:'салаты',snacks:'закуски',hot:'горячее',soups:'супы',fruits:'фрукты',
               sweets:'сладости',bakery:'выпечка',cheese:'сыры',drinks:'напитки'};
  return CATS.map(c=>counts[c.id]?`${names[c.id]} ${counts[c.id]}`:'').filter(Boolean).join(' · ');
}
function renderPresets(){
  $('#presetGrid').innerHTML=PRESETS.map(p=>{
    const covers=p.ids.slice(0,4).map(id=>`<img src="assets/${byId[id].img}" alt="" loading="lazy">`).join('');
    return `<button class="preset ${isPresetActive(p)?'active':''}" data-preset="${p.id}" type="button">
      ${p.focus?`<span class="preset-label">${esc(p.focus)}</span>`:''}
      <div class="preset-covers">${covers}${p.ids.length>4?`<span class="more">+${p.ids.length-4}</span>`:''}</div>
      <div class="preset-name">${esc(p.name)}</div>
      <div class="preset-desc">${esc(p.desc)}</div>
      <div class="preset-balance">${esc(presetBalance(p))}</div>
      <div class="preset-foot"><span>блюд в наборе <b>${p.ids.length}</b></span><span>${isPresetActive(p)?'выбрано':'—'}</span></div>
    </button>`;
  }).join('');
}

/* ---------- cuisines of Russia ---------- */
function cuisineIds(id){
  return id==='all' ? DISHES.filter(d=>d.cuisine).map(d=>d.id)
                    : DISHES.filter(d=>d.cuisine&&d.cuisine.includes(id)).map(d=>d.id);
}
function renderCuisines(){
  $('#cuisineGrid').innerHTML=CUISINES.map(c=>{
    const ids=cuisineIds(c.id);
    const covers=ids.slice(0,4).map(id=>`<img src="assets/${byId[id].img}" alt="" loading="lazy">`).join('');
    return `<button class="cuisine-card" data-cuisine="${c.id}" type="button">
      <div class="preset-covers">${covers}${ids.length>4?`<span class="more">+${ids.length-4}</span>`:''}</div>
      <div class="preset-name">${esc(c.name)}</div>
      <div class="preset-desc">${esc(c.desc)}</div>
      <div class="preset-foot"><span>блюд <b>${ids.length}</b></span><span>собрать →</span></div>
    </button>`;
  }).join('');
}

/* ---------- filters + menu ---------- */
function renderFilters(){
  const visibleCount=DISHES.filter(dishVisible).length;
  const catPills=CATS.map(c=>{
    const n=DISHES.filter(d=>d.cat===c.id&&dishVisible(d)).length;
    return `<button class="filter-pill" data-toggle-cat="${c.id}" aria-pressed="${visibleCats.has(c.id)}" type="button">${icon(c.icon)}${c.name} <b>${n}</b></button>`;
  }).join('');
  const cuisinePills=ALL_CUISINE_IDS.map(id=>{
    const n=DISHES.filter(d=>d.cuisine&&d.cuisine.includes(id)&&dishVisible(d)).length;
    return `<button class="filter-pill" data-toggle-cuisine="${id}" aria-pressed="${visibleCuisines.has(id)}" type="button">${CUISINE_SHORT[id]} <b>${n}</b></button>`;
  }).join('');

  $('#filters').innerHTML=`
    <div class="filters-top">
      <div class="filter-summary">Показано <b>${visibleCount}</b> из ${DISHES.length} блюд</div>
      <button class="filter-reset" data-reset-filters type="button">Сбросить фильтры</button>
    </div>
    <div class="filter-switches">
      <button class="switch-chip" data-toggle-national aria-pressed="${showNational}" type="button">Национальные кухни</button>
      <button class="switch-chip" data-toggle-selected aria-pressed="${hideSelected}" type="button">Скрыть выбранные</button>
      <button class="switch-chip" data-toggle-recipes aria-pressed="${recipesOnly}" type="button">С рецептами</button>
    </div>
    <div class="filter-groups">
      <div class="filter-group">
        <div class="filter-group-title">Категории</div>
        <div class="filter-pills">${catPills}</div>
      </div>
      <div class="filter-group ${showNational?'':'is-off'}">
        <div class="filter-group-title">Кухни народов России</div>
        <div class="filter-pills">${cuisinePills}</div>
      </div>
    </div>`;
}
function dishCard(d){
  return `<article class="dish ${selected.has(d.id)?'selected':''}" data-id="${d.id}" role="button" tabindex="0" aria-pressed="${selected.has(d.id)}" aria-label="${esc(d.name)}">
    <div class="dish-img"><img src="assets/${d.img}" alt="${esc(d.name)}" loading="lazy">${d.recipe?`<span class="recipe-badge" title="Есть пошаговый рецепт">${icon('#i-book')}</span>`:''}<span class="dish-check">${icon('#i-check')}</span></div>
    <div class="dish-body">
      ${d.cuisine?`<span class="cuisine-label">${CUISINE_NAMES[d.cuisine[0]]}</span>`:''}
      <h4>${esc(d.name)}</h4>
      <p class="dish-desc">${esc(d.desc)}</p>
      <ul class="ing-list">${d.items.map(i=>`<li title="${esc(i.n)} — ${esc(displayQty(i.q))}">${esc(i.n)} ${esc(displayQty(i.q))}</li>`).join('')}</ul>
      <div class="dish-foot">
        <span class="dish-state">${selected.has(d.id)?'в меню':'+ добавить'}</span>
        ${d.recipe?`<button class="dish-recipe" data-recipe="${d.id}" type="button">${icon('#i-book')} рецепт</button>`:''}
        <span class="dish-portions">на ${persons}</span>
      </div>
    </div>
  </article>`;
}
function renderMenu(){
  const visible=DISHES.filter(dishVisible);
  if(!visible.length){
    $('#menuContainer').innerHTML=`<div class="filter-empty">
      <b>Под фильтры ничего не подошло</b>
      <span>Включите категорию или кухню либо сбросьте фильтры.</span><br>
      <button data-reset-filters type="button">Сбросить фильтры</button>
    </div>`;
    return;
  }
  const shown=CATS.map(cat=>({cat,dishes:visible.filter(d=>d.cat===cat.id)})).filter(g=>g.dishes.length);
  $('#menuContainer').innerHTML=shown.map(({cat,dishes})=>{
    const picked=dishes.filter(d=>selected.has(d.id)).length;
    return `<div class="cat-block">
      <div class="cat-title"><span class="cat-icon">${icon(cat.icon)}</span><h3>${cat.name}</h3><span class="rule"></span><span class="qty">${picked} из ${dishes.length}</span></div>
      <div class="dish-grid">${dishes.map(dishCard).join('')}</div>
    </div>`;
  }).join('');
}

/* ---------- the table ---------- */
function renderTable(){
  const dishes=tableMode==='all' ? DISHES.filter(dishVisible) : DISHES.filter(d=>selected.has(d.id));
  $('#tableSurface').innerHTML = dishes.length ? dishes.map(d=>`
    <button class="plate ${selected.has(d.id)?'on':''}" data-plate="${d.id}" type="button" title="${esc(d.name)} — ${selected.has(d.id)?'убрать со стола':'добавить на стол'}">
      <span class="plate-dish"><img src="assets/${d.img}" alt="${esc(d.name)}" loading="lazy"></span>
      <span class="plate-label">${esc(d.name)}</span>
    </button>`).join('')
    : `<div class="final-empty">${tableMode==='all'?'По текущим фильтрам блюд нет.':'Стол пока пуст. Выберите блюда ниже или нажмите «Все блюда».'}</div>`;
  $('#tableCaption').textContent = tableMode==='all'
    ? `${dishes.length} ${dishes.length===1?'тарелка':(dishes.length<5?'тарелки':'тарелок')} в конструкторе · на ${persons} ${persons<5?'персоны':'персон'}`
    : `${selected.size} ${selected.size===1?'тарелка':(selected.size<5?'тарелки':'тарелок')} на столе · на ${persons} ${persons<5?'персоны':'персон'}`;
  document.querySelectorAll('.table-mode').forEach(b=>b.classList.toggle('active',b.dataset.mode===tableMode));
}

/* ---------- final list ---------- */
function finalListText(){
  let out=`НОВОГОДНИЙ СТОЛ — список блюд\nПерсон: ${persons}\n\n`;
  CATS.forEach(c=>{
    const dishes=DISHES.filter(d=>d.cat===c.id&&selected.has(d.id));
    if(!dishes.length) return;
    out+=`${c.name.toUpperCase()}\n`;
    dishes.forEach(d=>{ out+=`• ${d.name} — ${d.items.map(i=>i.n+' '+displayQty(i.q)).join(', ')}\n`; });
    out+='\n';
  });
  return out.trim();
}
function renderFinalList(){
  const groups=CATS.map(c=>({cat:c,dishes:DISHES.filter(d=>d.cat===c.id&&selected.has(d.id))})).filter(g=>g.dishes.length);
  $('#finalList').innerHTML = groups.length ? groups.map(g=>`
    <div class="final-group">
      <h4>${g.cat.name}</h4>
      <ul>${g.dishes.map(d=>`<li><span>${esc(d.name)}</span><em>${esc(d.time)} · на ${persons}</em></li>`).join('')}</ul>
    </div>`).join('')
    : `<div class="final-empty">На столе пока ничего нет — соберите меню выше.</div>`;
}

/* ---------- summary ---------- */
function renderSummary(pop=false){
  const el=$('#countNum');
  el.textContent=selected.size;
  if(pop){ el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  $('#categoryChips').innerHTML=CATS.map(c=>{
    const n=DISHES.filter(d=>d.cat===c.id&&selected.has(d.id)).length;
    return `<button class="cat-chip ${n?'active':''}" data-chip="${c.id}" type="button">${c.name} <b>${n}</b></button>`;
  }).join('');
}
function renderAll(pop=false){
  renderPersons(); renderPresets(); renderCuisines(); renderFilters(); renderMenu(); renderSummary(pop);
  renderTable(); renderFinalList();
  save(LS_SELECTED,[...selected]); save(LS_PERSONS,persons); saveFilters();
}

/* ---------- shopping ---------- */
function buildShopping(){
  const map=new Map();
  DISHES.filter(d=>selected.has(d.id)).forEach(d=>d.items.forEach(i=>{
    const {num,unit}=parseQty(i.q);
    const key=i.n+'|'+unit;
    if(!map.has(key)) map.set(key,{name:i.n,unit,num:0,g:i.g,from:[]});
    const row=map.get(key);
    row.num+=scale(num,unit); row.from.push(d.name);
  }));
  return map;
}
function sortedRows(map){
  return [...map.values()].sort((a,b)=>
    GROUPS.findIndex(g=>g.id===a.g)-GROUPS.findIndex(g=>g.id===b.g)||a.name.localeCompare(b.name,'ru'));
}
function renderShopping(){
  const map=buildShopping(), rows=sortedRows(map);
  $('#modalCount').textContent=`· ${selected.size} блюд · ${rows.length} позиций · на ${persons}`;
  if(!rows.length){
    $('#shoppingBody').innerHTML=`<div class="modal-empty">${icon('#i-list')}<br>Выберите хотя бы одно блюдо — здесь появится список покупок.</div>`;
    return;
  }
  $('#shoppingBody').innerHTML=GROUPS.map(g=>{
    const items=rows.filter(r=>r.g===g.id);
    if(!items.length) return '';
    return `<div class="shop-group"><h3>${g.name}</h3>${items.map(r=>{
      const key=r.name+'|'+r.unit;
      const source=r.from.slice(0,2).join(', ')+(r.from.length>2?` +${r.from.length-2}`:'');
      return `<label class="shop-item ${checked.has(key)?'done':''}" data-key="${esc(key)}">
        <span class="shop-box">${icon('#i-check')}</span><span class="shop-name">${esc(r.name)}</span>
        <span class="shop-source">${esc(source)}</span><span class="shop-qty">${fmt(r.num)} ${esc(plural(r.num,r.unit))}</span>
      </label>`;
    }).join('')}</div>`;
  }).join('');
}
function shoppingText(){
  const rows=sortedRows(buildShopping());
  let out=`НОВОГОДНИЙ СТОЛ — список покупок\nБлюд: ${selected.size} · персон: ${persons}\n\n`;
  GROUPS.forEach(g=>{
    const items=rows.filter(r=>r.g===g.id);
    if(!items.length) return;
    out+=`${g.name.toUpperCase()}\n`;
    items.forEach(r=>{ out+=`${checked.has(r.name+'|'+r.unit)?'[x]':'[ ]'} ${r.name} — ${fmt(r.num)} ${plural(r.num,r.unit)}\n`; });
    out+='\n';
  });
  return out.trim();
}

/* ---------- modals ---------- */
function openModal(){ renderShopping(); $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden','false'); }
function closeModal(){ $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden','true'); }
function openRecipe(id){
  const d=byId[id]; if(!d||!d.recipe) return;
  const source=d.recipe.source;
  $('#recipeTitle').textContent=d.name;
  $('#recipeMeta').textContent=`${source?source.name:'Редакционный рецепт'} · ${d.time} · на ${persons} ${persons===1?'персону':(persons<5?'персоны':'персон')}`;
  $('#recipeBody').innerHTML=`
    <ul class="recipe-ingredients">${d.items.map(i=>`<li>${esc(i.n)} — ${esc(displayQty(i.q))}</li>`).join('')}</ul>
    <ol class="recipe-steps">${d.recipe.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
    <div class="recipe-note">${esc(d.recipe.note)}</div>`;
  const link=$('#recipeSource');
  if(source&&source.url){ link.href=source.url; link.style.display=''; }
  else { link.removeAttribute('href'); link.style.display='none'; }
  $('#recipeModal').classList.add('open'); $('#recipeModal').setAttribute('aria-hidden','false');
}
function closeRecipe(){ $('#recipeModal').classList.remove('open'); $('#recipeModal').setAttribute('aria-hidden','true'); }

let toastTimer;
function toast(msg){
  const t=$('#toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2200);
}

/* ---------- events ---------- */
$('#personBtns').addEventListener('click',e=>{
  const btn=e.target.closest('[data-person]'); if(!btn) return;
  persons=Number(btn.dataset.person);
  renderAll(); if($('#modal').classList.contains('open')) renderShopping();
  toast(`Количества пересчитаны на ${persons} ${persons===1?'персону':(persons<5?'персоны':'персон')}`);
});
$('#presetGrid').addEventListener('click',e=>{
  const btn=e.target.closest('[data-preset]'); if(!btn) return;
  const p=PRESETS.find(x=>x.id===btn.dataset.preset);
  selected=new Set(p.ids); renderAll(true); toast(`«${p.name}» — ${p.ids.length} блюд`);
});
$('#cuisineGrid').addEventListener('click',e=>{
  const btn=e.target.closest('[data-cuisine]'); if(!btn) return;
  const ids=cuisineIds(btn.dataset.cuisine);
  selected=new Set(ids); renderAll(true);
  toast(`Стол собран: ${CUISINES.find(c=>c.id===btn.dataset.cuisine).name} · ${ids.length} блюд`);
});
$('#filters').addEventListener('click',e=>{
  const reset=e.target.closest('[data-reset-filters]');
  if(reset){ resetFilters(); renderAll(); toast('Фильтры сброшены'); return; }

  const cat=e.target.closest('[data-toggle-cat]');
  if(cat){
    const id=cat.dataset.toggleCat;
    visibleCats.has(id)?visibleCats.delete(id):visibleCats.add(id);
    renderAll(); return;
  }
  const cuisine=e.target.closest('[data-toggle-cuisine]');
  if(cuisine){
    const id=cuisine.dataset.toggleCuisine;
    visibleCuisines.has(id)?visibleCuisines.delete(id):visibleCuisines.add(id);
    renderAll(); return;
  }
  const national=e.target.closest('[data-toggle-national]');
  if(national){ showNational=!showNational; renderAll(); return; }
  const hide=e.target.closest('[data-toggle-selected]');
  if(hide){ hideSelected=!hideSelected; renderAll(); return; }
  const recipes=e.target.closest('[data-toggle-recipes]');
  if(recipes){ recipesOnly=!recipesOnly; renderAll(); }
});
$('#categoryChips').addEventListener('click',e=>{
  const btn=e.target.closest('[data-chip]'); if(!btn) return;
  visibleCats=new Set([btn.dataset.chip]);
  hideSelected=false; recipesOnly=false;
  renderAll();
  $('.menu-section').scrollIntoView({behavior:'smooth',block:'start'});
});
document.querySelector('.table-toggle').addEventListener('click',e=>{
  const btn=e.target.closest('[data-mode]'); if(!btn) return;
  tableMode=btn.dataset.mode; renderTable();
});
$('#tableSurface').addEventListener('click',e=>{
  const plate=e.target.closest('[data-plate]'); if(!plate) return;
  toggleDish(plate.dataset.plate);
});
$('#copyListBtn').addEventListener('click',async()=>{
  const text=finalListText();
  try{ await navigator.clipboard.writeText(text); toast('Список блюд скопирован'); }
  catch{
    const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); toast('Список блюд скопирован'); }catch{ toast('Не получилось скопировать'); }
    ta.remove();
  }
});
$('#printListBtn').addEventListener('click',()=>window.print());

function toggleDish(id){ selected.has(id)?selected.delete(id):selected.add(id); renderAll(true); }
$('#menuContainer').addEventListener('click',e=>{
  const reset=e.target.closest('[data-reset-filters]');
  if(reset){ resetFilters(); renderAll(); toast('Фильтры сброшены'); return; }
  const rec=e.target.closest('.dish-recipe');
  if(rec){ e.stopPropagation(); openRecipe(rec.dataset.recipe); return; }
  const card=e.target.closest('.dish'); if(card) toggleDish(card.dataset.id);
});
$('#menuContainer').addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ') return;
  const card=e.target.closest('.dish');
  if(card){ e.preventDefault(); toggleDish(card.dataset.id); }
});
$('#resetBtn').addEventListener('click',()=>{ selected.clear(); renderAll(true); toast('Меню очищено'); });
$('#listBtn').addEventListener('click',openModal);
$('#closeModal').addEventListener('click',closeModal);
$('#modal').addEventListener('click',e=>{ if(e.target.hasAttribute('data-close')) closeModal(); });
$('#closeRecipe').addEventListener('click',closeRecipe);
$('#recipeCloseBtn').addEventListener('click',closeRecipe);
$('#recipeModal').addEventListener('click',e=>{ if(e.target.hasAttribute('data-recipe-close')) closeRecipe(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeModal(); closeRecipe(); closeNavSheet(); } });
$('#shoppingBody').addEventListener('click',e=>{
  const row=e.target.closest('.shop-item'); if(!row) return;
  setTimeout(()=>{
    checked.has(row.dataset.key)?checked.delete(row.dataset.key):checked.add(row.dataset.key);
    row.classList.toggle('done',checked.has(row.dataset.key)); save(LS_CHECKED,[...checked]);
  },0);
});
$('#copyBtn').addEventListener('click',async()=>{
  const text=shoppingText();
  try{ await navigator.clipboard.writeText(text); toast('Список скопирован'); }
  catch{
    const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); toast('Список скопирован'); }catch{ toast('Не получилось скопировать'); }
    ta.remove();
  }
});
$('#printBtn').addEventListener('click',()=>window.print());

/* ---------- rail navigation ---------- */
const NAV_ITEMS = [
  {id:'summary',  num:'00', label:'Сводка'},
  {id:'table',    num:'01', label:'Стол'},
  {id:'variants', num:'02', label:'Варианты'},
  {id:'cuisines', num:'03', label:'Кухни'},
  {id:'menu',     num:'04', label:'Конструктор'},
  {id:'final',    num:'05', label:'Итог'}
];

function renderNav(){
  const rail=$('#railList'), sheet=$('#navSheetList');
  if(!rail||!sheet) return;
  rail.innerHTML=NAV_ITEMS.map(it=>
    `<li><a class="rail-item" href="#${it.id}" data-nav="${it.id}" aria-current="false"><span class="rail-label">${it.label}</span><span class="rail-num">${it.num}</span></a></li>`
  ).join('');
  sheet.innerHTML=NAV_ITEMS.map(it=>
    `<li><a href="#${it.id}" data-nav="${it.id}" aria-current="false"><span class="n">${it.num}</span><span>${it.label}</span></a></li>`
  ).join('');
}

function currentSection(){
  const probe=window.scrollY+Math.min(window.innerHeight*0.2,140);
  let current=NAV_ITEMS[0];
  for(const it of NAV_ITEMS){
    const el=document.getElementById(it.id);
    if(el&&el.getBoundingClientRect().top+window.scrollY<=probe) current=it;
  }
  const atEnd=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8;
  return atEnd?NAV_ITEMS[NAV_ITEMS.length-1]:current;
}

let navQueued=false;
function updateNav(){
  navQueued=false;
  const cur=currentSection();
  document.querySelectorAll('[data-nav]').forEach(a=>{
    a.setAttribute('aria-current',a.dataset.nav===cur.id?'true':'false');
  });
  const num=$('#navFabNum'), txt=$('#navFabText');
  if(num) num.textContent=cur.num;
  if(txt) txt.textContent=cur.label;
}
function queueNav(){
  if(navQueued) return;
  navQueued=true;
  requestAnimationFrame(updateNav);
}

function openNavSheet(){
  $('#navSheet').classList.add('open');
  $('#navSheet').setAttribute('aria-hidden','false');
  $('#navFab').setAttribute('aria-expanded','true');
  const active=$('#navSheetList a[aria-current="true"]')||$('#navSheetList a');
  if(active) active.focus({preventScroll:true});
}
function closeNavSheet(){
  const wasOpen=$('#navSheet').classList.contains('open');
  $('#navSheet').classList.remove('open');
  $('#navSheet').setAttribute('aria-hidden','true');
  $('#navFab').setAttribute('aria-expanded','false');
  if(wasOpen) $('#navFab').focus({preventScroll:true});
}

$('#navFab').addEventListener('click',()=>{
  $('#navSheet').classList.contains('open')?closeNavSheet():openNavSheet();
});
$('#navSheet').addEventListener('click',e=>{
  if(e.target.closest('[data-nav-close]')||e.target.closest('[data-nav]')) closeNavSheet();
});
document.addEventListener('scroll',queueNav,{passive:true});
window.addEventListener('resize',queueNav);

renderNav();
renderAll();
updateNav();
