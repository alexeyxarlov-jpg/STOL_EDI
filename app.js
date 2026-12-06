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
  /* ---- ваш финальный состав ---- */
  {id:'olivie', cat:'salads', name:'Оливье', img:'olivie.png', time:'35 мин',
   desc:'Яйца, колбаска, картошка, горошек и солёные огурчики.',
   items:[
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Колбаска',q:'80 г',g:'meat'},{n:'Горошек консервированный',q:'3 ст. л.',g:'grocery'},
    {n:'Огурцы солёные',q:'2 шт',g:'grocery'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Майонез',q:'2 ст. л.',g:'grocery'}]},

  {id:'caesar', cat:'salads', name:'Цезарь', img:'caesar.png', time:'30 мин',
   desc:'Грудка, романо, соус Цезарь, сухарики, черри и пармезан.',
   items:[
    {n:'Куриная грудка',q:'150 г',g:'meat'},{n:'Салат романо',q:'1 пучок',g:'veg'},
    {n:'Соус Цезарь',q:'2 ст. л.',g:'grocery'},{n:'Батон',q:'2 ломтик',g:'grocery'},
    {n:'Черри',q:'6 шт',g:'veg'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Пармезан',q:'30 г',g:'dairy'}]},

  {id:'cheese', cat:'salads', name:'Сырный по-еврейски', img:'salad.png', time:'15 мин',
   desc:'Сыр, чеснок, яйца и майонез — на помидорках, в маленькой тарелочке.',
   items:[
    {n:'Сыр твёрдый',q:'100 г',g:'dairy'},{n:'Чеснок',q:'1 зубчик',g:'veg'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Майонез',q:'2 ст. л.',g:'grocery'},
    {n:'Помидоры',q:'2 шт',g:'veg'}]},

  {id:'carrot', cat:'salads', name:'Морковный салат', img:'carrot.png', time:'15 мин',
   desc:'Морковь, чеснок и сыр — маленькая тарелочка под закуску.',
   items:[
    {n:'Морковь',q:'2 шт',g:'veg'},{n:'Сыр твёрдый',q:'60 г',g:'dairy'},
    {n:'Чеснок',q:'1 зубчик',g:'veg'},{n:'Майонез',q:'1 ст. л.',g:'grocery'}]},

  {id:'greek', cat:'salads', name:'Греческий салат', img:'salad.png', time:'15 мин',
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

  {id:'tomato', cat:'snacks', name:'Помидорки с сырной шапкой', img:'tomato.png', time:'15 мин',
   desc:'Черри под сырной шапкой с чесноком и зеленью.',
   items:[
    {n:'Черри',q:'10 шт',g:'veg'},{n:'Сыр твёрдый',q:'70 г',g:'dairy'},
    {n:'Чеснок',q:'1 зубчик',g:'veg'},{n:'Майонез',q:'1 ст. л.',g:'grocery'},
    {n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'caviar', cat:'snacks', name:'Тарталетки с красной икрой', img:'caviar.png', time:'10 мин',
   desc:'Масло, красная икра и зелень — самая новогодняя закуска.',
   items:[
    {n:'Тарталетки',q:'6 шт',g:'grocery'},{n:'Икра красная',q:'60 г',g:'meat'},
    {n:'Масло сливочное',q:'30 г',g:'dairy'},{n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'skewers', cat:'snacks', name:'Шпажки: сыр, колбаса, оливки', img:'skewersnew.png', time:'15 мин',
   desc:'Сыр, колбаска, оливки и маслины на шпажках.',
   items:[
    {n:'Сыр твёрдый',q:'60 г',g:'dairy'},{n:'Колбаска',q:'80 г',g:'meat'},
    {n:'Оливки',q:'50 г',g:'grocery'},{n:'Маслины',q:'50 г',g:'grocery'},
    {n:'Шпажки',q:'6 шт',g:'grocery'}]},

  {id:'sausage', cat:'snacks', name:'Небольшая колбасная нарезка', img:'sausage.png', time:'5 мин',
   desc:'Колбаска и часть сыра от шпажек, горчица рядом.',
   items:[
    {n:'Колбаска',q:'80 г',g:'meat'},{n:'Сыр твёрдый',q:'40 г',g:'dairy'},
    {n:'Горчица',q:'1 ст. л.',g:'grocery'}]},

  {id:'hotchicken', cat:'hot', name:'Картофель с курицей в сметане', img:'hotchicken.png', time:'60 мин',
   desc:'Запечённые картофель, курица, помидорки, морковь и лук в сметане или майонезе.',
   items:[
    {n:'Картофель',q:'3 шт',g:'veg'},{n:'Куриное филе',q:'150 г',g:'meat'},
    {n:'Помидоры',q:'2 шт',g:'veg'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'3 ст. л.',g:'dairy'},
    {n:'Майонез',q:'1 ст. л.',g:'grocery'},{n:'Масло оливковое',q:'1 ст. л.',g:'grocery'},
    {n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'pumpkinsoup', cat:'soups', name:'Тыквенный крем-суп', img:'pumpkinsoup.png', time:'40 мин',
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

  {id:'fruitplate', cat:'fruits', name:'Фруктовая тарелка', img:'fruitplate.png', time:'10 мин',
   desc:'Яблоки, груша, апельсин и виноград — красиво и без хлопот.',
   items:[
    {n:'Яблоки',q:'1 шт',g:'sweets'},{n:'Груша',q:'1 шт',g:'sweets'},
    {n:'Апельсин',q:'1 шт',g:'sweets'},{n:'Виноград',q:'100 г',g:'sweets'}]},

  {id:'bakedapple', cat:'fruits', name:'Яблоки с мёдом и корицей', img:'bakedapple.png', time:'25 мин',
   desc:'Тёплый десерт: яблоки, мёд, корица и орехи.',
   items:[
    {n:'Яблоки',q:'2 шт',g:'sweets'},{n:'Мёд',q:'2 ч. л.',g:'grocery'},
    {n:'Корица',q:'1 ч. л.',g:'grocery'},{n:'Орехи',q:'20 г',g:'grocery'}]},

  {id:'grapes', cat:'fruits', name:'Виноград', img:'fruitplate.png', time:'5 мин',
   desc:'Просто свежий виноград к сыру и сладостям.',
   items:[{n:'Виноград',q:'200 г',g:'sweets'}]},

  {id:'mandarin', cat:'fruits', name:'Мандарины', img:'mandarin.png', time:'2 мин',
   desc:'Главный новогодний фрукт, просто на тарелке.',
   items:[{n:'Мандарины',q:'4 шт',g:'sweets'}]},

  {id:'truffles', cat:'sweets', name:'Шоколадные трюфели', img:'truffles.png', time:'15 мин + охлаждение',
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

  {id:'brownie', cat:'sweets', name:'Брауни', img:'brownie.png', time:'35 мин',
   desc:'Плотный шоколадный кекс с тонкой хрустящей корочкой.',
   items:[
    {n:'Шоколад',q:'100 г',g:'grocery'},{n:'Масло сливочное',q:'80 г',g:'dairy'},
    {n:'Яйца',q:'2 шт',g:'dairy'},{n:'Сахар',q:'100 г',g:'grocery'},
    {n:'Мука',q:'60 г',g:'grocery'},{n:'Какао',q:'1 ст. л.',g:'grocery'}]},

  {id:'cookies', cat:'sweets', name:'Печенье с шоколадной крошкой', img:'cookies.png', time:'25 мин',
   desc:'Классическое печенье к какао и чаю.',
   items:[
    {n:'Мука',q:'120 г',g:'grocery'},{n:'Масло сливочное',q:'60 г',g:'dairy'},
    {n:'Яйцо',q:'1 шт',g:'dairy'},{n:'Сахар',q:'60 г',g:'grocery'},
    {n:'Шоколадная крошка',q:'50 г',g:'grocery'}]},

  {id:'croissant', cat:'bakery', name:'Круассаны', img:'croissant.png', time:'10 мин',
   desc:'Готовые круассаны — чуть подогреть и подать.',
   items:[{n:'Круассаны',q:'4 шт',g:'grocery'}]},

  {id:'applepie', cat:'bakery', name:'Яблочный пирог', img:'applepie.png', time:'45 мин',
   desc:'Слоёное тесто, яблоки, сахар и корица.',
   items:[
    {n:'Яблоки',q:'3 шт',g:'sweets'},{n:'Тесто слоёное',q:'200 г',g:'grocery'},
    {n:'Сахар',q:'2 ст. л.',g:'grocery'},{n:'Корица',q:'1 ч. л.',g:'grocery'}]},

  {id:'cheeseplate', cat:'cheese', name:'Сырная тарелка', img:'cheeseplate.png', time:'10 мин',
   desc:'Твёрдый сыр, сыр с плесенью, мёд, орехи и груша.',
   items:[
    {n:'Сыр твёрдый',q:'80 г',g:'dairy'},{n:'Сыр с плесенью',q:'60 г',g:'dairy'},
    {n:'Мёд',q:'1 ст. л.',g:'grocery'},{n:'Орехи',q:'30 г',g:'grocery'},
    {n:'Груша',q:'1 шт',g:'sweets'}]},

  {id:'muffin', cat:'bakery', name:'Пироженки / маффины', img:'muffin.png', time:'5 мин',
   desc:'К чаю и какао — 4 штуки на двоих.',
   items:[{n:'Маффины',q:'4 шт',g:'grocery'}]},

  {id:'cola', cat:'drinks', name:'Кола', img:'cola.png', time:'2 мин',
   desc:'Классическая газировка со льдом.',
   items:[{n:'Кола',q:'1 л',g:'drinks'},{n:'Лёд',q:'200 г',g:'drinks'}]},

  {id:'juice', cat:'drinks', name:'Сок', img:'juice.png', time:'2 мин',
   desc:'Апельсиновый сок — нейтральный вариант для стола.',
   items:[{n:'Сок апельсиновый',q:'1 л',g:'drinks'}]},

  {id:'lime', cat:'drinks', name:'Лайм фреш', img:'lemonade.png', time:'5 мин',
   desc:'Свежий лайм, вода, немного сахара и лёд.',
   items:[
    {n:'Лайм',q:'2 шт',g:'veg'},{n:'Вода',q:'200 мл',g:'drinks'},
    {n:'Сахар',q:'1 ст. л.',g:'grocery'},{n:'Лёд',q:'100 г',g:'drinks'}]},

  {id:'cocoa', cat:'drinks', name:'Какао со сливками', img:'cocoa.png', time:'5 мин',
   desc:'Маккофе в пакетиках, горячее молоко и сливки.',
   items:[
    {n:'Какао Маккофе',q:'4 пакетик',g:'drinks'},{n:'Молоко',q:'300 мл',g:'dairy'},
    {n:'Сливки',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ч. л.',g:'grocery'}]},

  /* ---- кухни народов России ---- */
  {id:'echpochmak', cat:'bakery', cuisine:['tatar'], name:'Эчпочмак', img:'echpochmak.png', time:'50 мин',
   desc:'Татарский треугольный пирожок с говядиной и картошкой.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Говядина',q:'150 г',g:'meat'},
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Яйцо',q:'1 шт',g:'dairy'}]},

  {id:'kystybyi', cat:'bakery', cuisine:['tatar'], name:'Кыстыбый', img:'kystybyi.png', time:'30 мин',
   desc:'Тонкая татарская лепёшка с картофельным пюре и маслом.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Картофель',q:'3 шт',g:'veg'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Масло сливочное',q:'30 г',g:'dairy'}]},

  {id:'gubadia', cat:'bakery', cuisine:['tatar'], name:'Губадия', img:'gubadia.png', time:'70 мин',
   desc:'Праздничный татарский пирог: мясо, рис, изюм, курага и яйцо.',
   items:[{n:'Тесто слоёное',q:'300 г',g:'grocery'},{n:'Фарш',q:'200 г',g:'meat'},
    {n:'Рис',q:'100 г',g:'grocery'},{n:'Изюм',q:'50 г',g:'sweets'},{n:'Курага',q:'50 г',g:'sweets'},
    {n:'Яйца',q:'2 шт',g:'dairy'}]},

  {id:'belesh', cat:'bakery', cuisine:['tatar','bashkir'], name:'Белёш', img:'belesh.png', time:'60 мин',
   desc:'Круглый пирог с мясом и картошкой — и татарский, и башкирский стол.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Говядина',q:'200 г',g:'meat'},
    {n:'Картофель',q:'2 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Бульон',q:'100 мл',g:'grocery'}]},

  {id:'chakchak', cat:'sweets', cuisine:['tatar'], name:'Чак-чак', img:'chakchak.png', time:'40 мин',
   desc:'Жареные шарики из теста, снованные в мёд — главная татарская сладость.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйца',q:'2 шт',g:'dairy'},
    {n:'Мёд',q:'150 г',g:'grocery'},{n:'Сахар',q:'50 г',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'shulpa', cat:'soups', cuisine:['tatar'], name:'Шулпа', img:'shulpa.png', time:'70 мин',
   desc:'Татарский мясной суп с картошкой и лапшой.',
   items:[{n:'Говядина',q:'200 г',g:'meat'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Морковь',q:'1 шт',g:'veg'},{n:'Лук',q:'1 шт',g:'veg'},{n:'Лапша',q:'50 г',g:'grocery'}]},

  {id:'baursak', cat:'bakery', cuisine:['bashkir','kalmyk'], name:'Баурсак', img:'baursak.png', time:'30 мин',
   desc:'Пышные жареные шарики из теста — башкирская и калмыцкая закуска.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ст. л.',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'kumys', cat:'drinks', cuisine:['bashkir'], name:'Кумыс', img:'kumys.png', time:'2 мин',
   desc:'Напиток из кобыльего молока — лёгкая кислинка и хмель.',
   items:[{n:'Кумыс',q:'500 мл',g:'drinks'}]},

  {id:'khinkal', cat:'hot', cuisine:['caucasus'], name:'Хинкал', img:'khinkal.png', time:'60 мин',
   desc:'Дагестанские галушки с мясным соусом и чесноком.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Говядина',q:'200 г',g:'meat'},{n:'Лук',q:'1 шт',g:'veg'},
    {n:'Помидоры',q:'2 шт',g:'veg'},{n:'Чеснок',q:'2 зубчик',g:'veg'}]},

  {id:'osetian', cat:'bakery', cuisine:['caucasus'], name:'Осетинский пирог', img:'osetian.png', time:'50 мин',
   desc:'Круглый пирог с сыром и зеленью — осетинская классика.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Сыр твёрдый',q:'200 г',g:'dairy'},
    {n:'Зелень',q:'1 пучок',g:'veg'},{n:'Масло сливочное',q:'30 г',g:'dairy'}]},

  {id:'zhizhig', cat:'hot', cuisine:['caucasus'], name:'Жижиг-галнаш', img:'zhizhig.png', time:'80 мин',
   desc:'Чеченское блюдо из кусков мяса с рисом и томатным соусом.',
   items:[{n:'Говядина',q:'250 г',g:'meat'},{n:'Рис',q:'100 г',g:'grocery'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Помидоры',q:'2 шт',g:'veg'},{n:'Специи',q:'1 ч. л.',g:'grocery'}]},

  {id:'adyghe', cat:'cheese', cuisine:['caucasus'], name:'Адыгейский сыр', img:'adyghe.png', time:'5 мин',
   desc:'Мягкий сыр с нежной кислинкой, с зеленью и хлебом.',
   items:[{n:'Сыр адыгейский',q:'150 г',g:'dairy'},{n:'Зелень',q:'1 пучок',g:'veg'},
    {n:'Хлеб',q:'2 ломтик',g:'grocery'}]},

  {id:'ukha', cat:'soups', cuisine:['pomor'], name:'Поморская уха', img:'ukha.png', time:'45 мин',
   desc:'Прозрачный суп из белой рыбы с картошкой и зеленью.',
   items:[{n:'Рыба белая',q:'300 г',g:'meat'},{n:'Картофель',q:'2 шт',g:'veg'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Морковь',q:'1 шт',g:'veg'},
    {n:'Вода',q:'700 мл',g:'drinks'},{n:'Зелень',q:'1 пучок',g:'veg'}]},

  {id:'kalitki', cat:'bakery', cuisine:['pomor'], name:'Калитки', img:'kalitki.png', time:'45 мин',
   desc:'Поморские открытые пирожки с рыбой, картошкой или грибами.',
   items:[{n:'Тесто для пирожков',q:'300 г',g:'grocery'},{n:'Рыба белая',q:'150 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Картофель',q:'1 шт',g:'veg'},
    {n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'stroganina', cat:'snacks', cuisine:['pomor','siberian'], name:'Строганина', img:'stroganina.png', time:'10 мин',
   desc:'Тонкие ломтики свежемороженой белой рыбы с солью и лимоном.',
   items:[{n:'Рыба белая',q:'200 г',g:'meat'},{n:'Лимон',q:'0.5 шт',g:'veg'},
    {n:'Соль',q:'1 ч. л.',g:'grocery'},{n:'Перец',q:'0.5 ч. л.',g:'grocery'}]},

  {id:'pelmeni', cat:'hot', cuisine:['siberian'], name:'Сибирские пельмени', img:'pelmeni.png', time:'45 мин',
   desc:'Пельмени со сметаной — сибирский вариант домашнего ужина.',
   items:[{n:'Тесто для пельменей',q:'300 г',g:'grocery'},{n:'Фарш',q:'250 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'3 ст. л.',g:'dairy'}]},

  {id:'pinenuts', cat:'snacks', cuisine:['siberian'], name:'Кедровые орехи', img:'pinenuts.png', time:'2 мин',
   desc:'Сибирская закуска к чаю и какао.',
   items:[{n:'Орехи кедровые',q:'80 г',g:'sweets'}]},

  {id:'bortsog', cat:'sweets', cuisine:['kalmyk'], name:'Борцог', img:'bortsog.png', time:'30 мин',
   desc:'Калмыцкие хрустящие оладьи, похожие на баурсак.',
   items:[{n:'Мука',q:'200 г',g:'grocery'},{n:'Яйцо',q:'1 шт',g:'dairy'},
    {n:'Молоко',q:'100 мл',g:'dairy'},{n:'Сахар',q:'1 ч. л.',g:'grocery'},
    {n:'Масло растительное',q:'200 мл',g:'grocery'}]},

  {id:'jomba', cat:'drinks', cuisine:['kalmyk','buryat'], name:'Джомба', img:'jomba.png', time:'10 мин',
   desc:'Калмыцкий и бурятский чай с молоком, солью и маслом.',
   items:[{n:'Чай зелёный',q:'2 ч. л.',g:'grocery'},{n:'Молоко',q:'300 мл',g:'dairy'},
    {n:'Вода',q:'200 мл',g:'drinks'},{n:'Соль',q:'1 ч. л.',g:'grocery'},
    {n:'Масло сливочное',q:'20 г',g:'dairy'}]},

  {id:'khuushuur', cat:'hot', cuisine:['buryat'], name:'Хуушур', img:'khuushuur.png', time:'50 мин',
   desc:'Бурятские вареники с мясом, подаются со сметаной.',
   items:[{n:'Тесто для пельменей',q:'300 г',g:'grocery'},{n:'Говядина',q:'200 г',g:'meat'},
    {n:'Лук',q:'1 шт',g:'veg'},{n:'Сметана',q:'2 ст. л.',g:'dairy'}]},
];

const BASE_IDS = ['olivie','caesar','cheese','carrot','tomato','caviar','skewers','sausage','hotchicken','mandarin','muffin','cola','juice','lime','cocoa'];
const PRESETS = [
  {id:'final', name:'Наш выбор', desc:'Договорённый состав без изменений', ids:BASE_IDS},
  {id:'grazing', name:'Закуски и напитки', desc:'Сидим, перекусываем, не готовим',
   ids:['tomato','caviar','skewers','sausage','mandarin','muffin','cola','juice','lime','cocoa']},
  {id:'dinner', name:'Салаты и горячее', desc:'Основной стол без мелочей',
   ids:['olivie','caesar','cheese','carrot','hotchicken','greek','pumpkinsoup','cola','juice']},
  {id:'sweet', name:'Сладкий стол', desc:'Фрукты, десерты, выпечка и какао',
   ids:['fruitplate','bakedapple','grapes','mandarin','truffles','brownie','cookies','croissant','applepie','cheeseplate','cocoa']},
  {id:'feast', name:'Большой стол', desc:'Всё, что есть в конструкторе', ids:DISHES.map(d=>d.id)},
];

const CUISINE_NAMES = {
  tatar:'Татарская кухня', bashkir:'Башкирская кухня', caucasus:'Кавказская кухня',
  pomor:'Поморская кухня', siberian:'Сибирская кухня', kalmyk:'Калмыцкая кухня',
  buryat:'Бурятская кухня'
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
let filter = 'all';
let tableMode = 'selected';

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
function renderPresets(){
  $('#presetGrid').innerHTML=PRESETS.map(p=>{
    const covers=p.ids.slice(0,4).map(id=>`<img src="assets/${byId[id].img}" alt="" loading="lazy">`).join('');
    return `<button class="preset ${isPresetActive(p)?'active':''}" data-preset="${p.id}" type="button">
      <div class="preset-covers">${covers}${p.ids.length>4?`<span class="more">+${p.ids.length-4}</span>`:''}</div>
      <div class="preset-name">${esc(p.name)}</div>
      <div class="preset-desc">${esc(p.desc)}</div>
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
  const all=[{id:'all',name:'Всё'},...CATS,{id:'recipes',name:'С рецептами'}];
  $('#filters').innerHTML=all.map(c=>
    `<button class="filter-btn ${filter===c.id?'active':''}" data-filter="${c.id}" type="button">${c.name}</button>`).join('');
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
  if(filter==='recipes'){
    const dishes=DISHES.filter(d=>d.recipe);
    $('#menuContainer').innerHTML=`<div class="cat-block">
      <div class="cat-title"><span class="cat-icon">${icon('#i-book')}</span><h3>Рецепты</h3><span class="rule"></span><span class="qty">${dishes.length} блюд</span></div>
      <div class="dish-grid">${dishes.map(dishCard).join('')}</div>
    </div>`;
    return;
  }
  const shown=CATS.filter(c=>filter==='all'||filter===c.id);
  $('#menuContainer').innerHTML=shown.map(cat=>{
    const dishes=DISHES.filter(d=>d.cat===cat.id);
    const picked=dishes.filter(d=>selected.has(d.id)).length;
    return `<div class="cat-block">
      <div class="cat-title"><span class="cat-icon">${icon(cat.icon)}</span><h3>${cat.name}</h3><span class="rule"></span><span class="qty">${picked} из ${dishes.length}</span></div>
      <div class="dish-grid">${dishes.map(dishCard).join('')}</div>
    </div>`;
  }).join('');
}

/* ---------- the table ---------- */
function renderTable(){
  const dishes = tableMode==='all' ? DISHES : DISHES.filter(d=>selected.has(d.id));
  $('#tableSurface').innerHTML = dishes.length ? dishes.map(d=>`
    <button class="plate ${selected.has(d.id)?'on':''}" data-plate="${d.id}" type="button" title="${esc(d.name)} — ${selected.has(d.id)?'убрать со стола':'добавить на стол'}">
      <span class="plate-dish"><img src="assets/${d.img}" alt="${esc(d.name)}" loading="lazy"></span>
      <span class="plate-label">${esc(d.name)}</span>
    </button>`).join('')
    : `<div class="final-empty">Стол пока пуст. Выберите блюда ниже или нажмите «Все блюда».</div>`;
  $('#tableCaption').textContent = tableMode==='all'
    ? `весь конструктор · ${DISHES.length} тарелок · на ${persons} ${persons<5?'персоны':'персон'}`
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
  save(LS_SELECTED,[...selected]); save(LS_PERSONS,persons);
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
  $('#recipeTitle').textContent=d.name;
  $('#recipeMeta').textContent=`${d.recipe.source.name} · ${d.time} · на ${persons} ${persons===1?'персону':(persons<5?'персоны':'персон')}`;
  $('#recipeBody').innerHTML=`
    <ul class="recipe-ingredients">${d.items.map(i=>`<li>${esc(i.n)} — ${esc(displayQty(i.q))}</li>`).join('')}</ul>
    <ol class="recipe-steps">${d.recipe.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
    <div class="recipe-note">${esc(d.recipe.note)}</div>`;
  $('#recipeSource').href=d.recipe.source.url;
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
  const btn=e.target.closest('[data-filter]'); if(!btn) return;
  filter=btn.dataset.filter; renderFilters(); renderMenu();
});
$('#categoryChips').addEventListener('click',e=>{
  const btn=e.target.closest('[data-chip]'); if(!btn) return;
  filter=btn.dataset.chip; renderFilters(); renderMenu();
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
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeModal(); closeRecipe(); } });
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

renderAll();
