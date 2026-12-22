import React, { createContext, useContext, useEffect, useState } from 'react';

const LANG_KEY = 'flavorverse:lang';

const TRANSLATIONS = {
  en: {
    home: 'Home',
    explore: 'Explore',
    favorites: 'Favorites',
    surpriseMe: 'Surprise Me',
    picking: 'Picking...',
    heroBadge: 'Global Culinary Atlas',
    heroTitle1: 'Taste the World with',
    heroTitle2: 'FlavorVerse!',
    heroDesc:
      'Explore hundreds of authentic dishes by category or world cuisine, check off ingredients as you cook, and watch step-by-step video recipes.',
    startCooking: 'Start Cooking ↓',
    searchPlaceholder: 'Search recipes (e.g. Pasta, Chicken, Cake, Curry)...',
    allCuisines: 'All Cuisines',
    cuisineSuffix: 'Cuisine',
    recipesSuffix: 'Recipes',
    searchPrefix: 'Search',
    featuredRecipes: 'Featured Recipes',
    dishes: 'dishes',
    showMore: 'Show More',
    left: 'left',
    noRecipes: 'No recipes found. Try another keyword or pick a category above.',
    allRecipes: 'All Recipes',
    share: 'Share',
    linkCopied: 'Link Copied!',
    saved: 'Saved',
    saveRecipe: 'Save Recipe',
    cookingTimer: 'Cooking Timer',
    start: 'Start',
    pause: 'Pause',
    ingredientsChecklist: 'Ingredients Checklist',
    ready: 'ready',
    instructions: 'Step-by-Step Instructions',
    videoTutorial: 'Video Tutorial',
    moreDishes: 'More Dishes',
    recipeNotFound: 'Recipe not found',
    backHome: 'Back to Home',
    personalCookbook: 'Personal Cookbook',
    savedRecipes: 'Saved Recipes',
    exploreMore: 'Explore More',
    cookbookEmpty: 'Your cookbook is empty',
    cookbookHint: 'Tap the heart icon on any dish to save it here for quick cooking.',
    browseRecipes: 'Browse Recipes',
    poweredBy: 'Powered by TheMealDB API • FlavorVerse',
    categories: {
      All: 'All',
      Breakfast: 'Breakfast',
      Chicken: 'Chicken',
      Beef: 'Beef',
      Pasta: 'Pasta',
      Seafood: 'Seafood',
      Vegetarian: 'Vegetarian',
      Dessert: 'Dessert',
      Lamb: 'Lamb',
      Pork: 'Pork',
      Side: 'Side',
      Starter: 'Starter',
      Vegan: 'Vegan',
      Miscellaneous: 'Other',
    },
  },
  ru: {
    home: 'Главная',
    explore: 'Рецепты',
    favorites: 'Избранное',
    surpriseMe: 'Случайный',
    picking: 'Выбираю...',
    heroBadge: 'Мировой кулинарный атлас',
    heroTitle1: 'Попробуй мир на вкус с',
    heroTitle2: 'FlavorVerse!',
    heroDesc:
      'Ищи сотни блюд по категориям и кухням мира, отмечай ингредиенты в чек-листе и готовь по пошаговым видео-рецептам.',
    startCooking: 'Начать готовить ↓',
    searchPlaceholder: 'Поиск рецептов (например: Pasta, Chicken, Cake)...',
    allCuisines: 'Все кухни мира',
    cuisineSuffix: 'кухня',
    recipesSuffix: 'рецепты',
    searchPrefix: 'Поиск',
    featuredRecipes: 'Популярные рецепты',
    dishes: 'блюд',
    showMore: 'Показать ещё',
    left: 'осталось',
    noRecipes: 'Рецепты не найдены. Попробуй другое слово или выбери категорию выше.',
    allRecipes: 'Все рецепты',
    share: 'Поделиться',
    linkCopied: 'Ссылка скопирована!',
    saved: 'В избранном',
    saveRecipe: 'В избранное',
    cookingTimer: 'Таймер готовки',
    start: 'Старт',
    pause: 'Пауза',
    ingredientsChecklist: 'Чек-лист ингредиентов',
    ready: 'готово',
    instructions: 'Пошаговая инструкция',
    videoTutorial: 'Видео-рецепт',
    moreDishes: 'Похожие блюда',
    recipeNotFound: 'Рецепт не найден',
    backHome: 'На главную',
    personalCookbook: 'Личная книга рецептов',
    savedRecipes: 'Сохранённые рецепты',
    exploreMore: 'Искать ещё',
    cookbookEmpty: 'В избранном пока пусто',
    cookbookHint: 'Нажми на сердце у любого блюда, чтобы сохранить его сюда.',
    browseRecipes: 'Смотреть рецепты',
    poweredBy: 'На базе TheMealDB API • FlavorVerse',
    categories: {
      All: 'Все',
      Breakfast: 'Завтраки',
      Chicken: 'Курица',
      Beef: 'Говядина',
      Pasta: 'Паста',
      Seafood: 'Морепродукты',
      Vegetarian: 'Вегетарианское',
      Dessert: 'Десерты',
      Lamb: 'Баранина',
      Pork: 'Свинина',
      Side: 'Гарниры',
      Starter: 'Закуски',
      Vegan: 'Веган',
      Miscellaneous: 'Разное',
    },
  },
  uz: {
    home: 'Bosh sahifa',
    explore: 'Retseptlar',
    favorites: 'Sevimlilar',
    surpriseMe: 'Tasodifiy',
    picking: 'Tanlanmoqda...',
    heroBadge: 'Jahon oshxonasi atlasi',
    heroTitle1: 'Dunyo ta’mlarini kashf eting:',
    heroTitle2: 'FlavorVerse!',
    heroDesc:
      'Yuzlab taomlarni kategoriya va jahon oshxonalari bo‘yicha toping, masalliqlarni belgilab boring va video-retseptlar bilan tayyorlang.',
    startCooking: 'Tayyorlashni boshlash ↓',
    searchPlaceholder: 'Retsept qidirish (masalan: Pasta, Chicken, Cake)...',
    allCuisines: 'Barcha oshxonalar',
    cuisineSuffix: 'oshxonasi',
    recipesSuffix: 'retseptlari',
    searchPrefix: 'Qidiruv',
    featuredRecipes: 'Mashhur retseptlar',
    dishes: 'taom',
    showMore: 'Yana ko‘rsatish',
    left: 'qoldi',
    noRecipes: 'Retsept topilmadi. Boshqa so‘z kiriting yoki kategoriyani tanlang.',
    allRecipes: 'Barcha retseptlar',
    share: 'Ulashish',
    linkCopied: 'Havola nusxalandi!',
    saved: 'Saqlangan',
    saveRecipe: 'Saqlash',
    cookingTimer: 'Pishirish taymeri',
    start: 'Boshlash',
    pause: 'Pauza',
    ingredientsChecklist: 'Masalliqlar ro‘yxati',
    ready: 'tayyor',
    instructions: 'Bosqichma-bosqich ko‘rsatma',
    videoTutorial: 'Video retsept',
    moreDishes: 'O‘xshash taomlar',
    recipeNotFound: 'Retsept topilmadi',
    backHome: 'Bosh sahifaga',
    personalCookbook: 'Shaxsiy retseptlar kitobi',
    savedRecipes: 'Saqlangan retseptlar',
    exploreMore: 'Yana qidirish',
    cookbookEmpty: 'Sevimlilar ro‘yxati bo‘sh',
    cookbookHint: 'Yoqqan taomingizdagi yurakcha tugmasini bosing — u shu yerda saqlanadi.',
    browseRecipes: 'Retseptlarni ko‘rish',
    poweredBy: 'TheMealDB API asosida • FlavorVerse',
    categories: {
      All: 'Barchasi',
      Breakfast: 'Nonushta',
      Chicken: 'Tovuq',
      Beef: 'Mol go‘shti',
      Pasta: 'Pasta',
      Seafood: 'Dengiz taomlari',
      Vegetarian: 'Vegetarian',
      Dessert: 'Shirinliklar',
      Lamb: 'Qo‘y go‘shti',
      Pork: 'Cho‘chqa',
      Side: 'Garnirlar',
      Starter: 'Salat va gazaklar',
      Vegan: 'Vegan',
      Miscellaneous: 'Boshqa',
    },
  },
};

const LangContext = createContext({
  lang: 'ru',
  setLang: () => {},
  t: TRANSLATIONS.ru,
  tCategory: (cat) => cat,
});

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('ru');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved && TRANSLATIONS[saved]) {
        setLangState(saved);
      }
    } catch {
      // Ignore
    }
  }, []);

  const setLang = (next) => {
    if (!TRANSLATIONS[next]) return;
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore
    }
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const tCategory = (cat) => t.categories?.[cat] || cat;

  return (
    <LangContext.Provider value={{ lang, setLang, t, tCategory }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
