// Greenbite sample weekly menu: 21–27 December
// [name, description, kcal, protein g, carbs g, allergens, ingredients, served cold]
const DISHES = {
  'hp-chicken':   ['Grilled Lemon Chicken', 'Chargrilled chicken breast, roasted courgette, peppers and a lemon herb dressing.', 480, 46, 18, [], 'Chicken breast, courgette, red pepper, lemon, olive oil, garlic, parsley, thyme'],
  'meal-2':       ['Steak & Garden Salad', 'Seared beef strips, butter lettuce, cherry tomatoes, toasted seeds and herbs.', 430, 34, 14, [], 'Beef sirloin, butter lettuce, cherry tomatoes, pumpkin seeds, sunflower seeds, chives, olive oil, red wine vinegar', true],
  'meal-3':       ['Chicken Caesar Salad', 'Roast chicken, crisp romaine, parmesan, cherry tomatoes and a light Caesar dressing.', 460, 38, 16, ['Dairy', 'Eggs', 'Gluten', 'Fish'], 'Roast chicken, romaine, parmesan, cherry tomatoes, sourdough croutons, Caesar dressing (egg yolk, anchovy, lemon, garlic)', true],
  'hp-burrito':   ['Chicken Burrito Bowl', 'Spiced chicken, black beans, brown rice, corn salsa and Greek yoghurt.', 540, 42, 48, ['Dairy'], 'Chicken thigh, black beans, brown rice, sweetcorn, tomato, red onion, coriander, Greek yoghurt, smoked paprika, cumin'],
  'hp-shrimp':    ['Chilli Garlic Prawn Pasta', 'High protein pasta, king prawns, cherry tomatoes, chilli and parsley.', 520, 39, 52, ['Gluten', 'Shellfish'], 'High protein wheat pasta, king prawns, cherry tomatoes, garlic, red chilli, parsley, olive oil'],
  'hp-wrap':      ['Chicken Shawarma Wrap', 'Marinated chicken, crunchy slaw and garlic yoghurt in a wholewheat wrap.', 490, 40, 44, ['Gluten', 'Dairy'], 'Chicken thigh, wholewheat tortilla, white cabbage, red cabbage, carrot, garlic yoghurt, shawarma spices'],
  'meal-1':       ['Roasted Veggie Power Plate', 'Seasonal roasted vegetables, chickpeas, avocado and tahini lemon sauce.', 445, 18, 28, ['Sesame'], 'Sweet potato, red pepper, broccoli, chickpeas, avocado, tahini, lemon, garlic'],
  'lc-poke':      ['Salmon Poke Bowl', 'Seared salmon, edamame, egg, corn, cucumber and red cabbage with sesame lime dressing.', 470, 34, 22, ['Fish', 'Eggs', 'Soy', 'Sesame'], 'Salmon, edamame, boiled egg, sweetcorn, cucumber, red cabbage, sesame oil, soy sauce, lime', true],
  'lc-kale':      ['Kale & Chickpea Crunch', 'Massaged kale, roasted chickpeas, parmesan and a lemon garlic dressing.', 390, 19, 24, ['Dairy'], 'Kale, roasted chickpeas, parmesan, lemon, garlic, olive oil', true],
  'plan-lowcarb': ['Green Goddess Bowl', 'Quinoa, sugar snap peas, avocado, roasted peppers and green herb sauce.', 420, 17, 30, [], 'Quinoa, sugar snap peas, avocado, roasted peppers, spinach, basil, parsley, lemon, olive oil'],
  'meal-4':       ['Egg & Avocado Breakfast Bowl', 'Soft-boiled egg, avocado, spinach, radish and seeded crackers.', 390, 21, 16, ['Eggs', 'Gluten'], 'Free-range eggs, avocado, baby spinach, radish, seeded wheat crackers, chilli flakes', true],
  'lc-herb':      ['Herb Garden Salad', 'Mixed leaves, carrot, olives, walnuts, feta and red onion with a light vinaigrette.', 340, 12, 20, ['Nuts', 'Dairy'], 'Mixed leaves, carrot, kalamata olives, walnuts, feta, red onion, olive oil, cider vinegar', true],
  'plan-keto':    ['Creamy Salmon Florentine', 'Pan seared salmon in a creamy spinach and sun-dried tomato sauce.', 560, 38, 7, ['Fish', 'Dairy'], 'Salmon, spinach, double cream, sun-dried tomatoes, garlic, parmesan'],
  'k-curry':      ['Coconut Salmon Curry', 'Salmon fillet simmered in coconut milk, ginger and turmeric.', 540, 36, 9, ['Fish'], 'Salmon, coconut milk, spinach, ginger, garlic, turmeric, chilli, coriander'],
  'k-steak':      ['Steak & Greens Platter', 'Sliced sirloin, sautéed greens, chilli and a garlic butter glaze.', 580, 44, 6, ['Dairy'], 'Beef sirloin, tenderstem broccoli, green beans, spinach, butter, garlic, chilli'],
  'k-avocado':    ['Avocado Chilli Bowl', 'Avocado, cucumber, toasted nuts, chilli and a lime olive oil dressing.', 510, 14, 10, ['Nuts'], 'Avocado, cucumber, toasted almonds, red chilli, coriander, lime, olive oil', true],
  'meal-6':       ['Herb Butter Salmon', 'Pan seared salmon, roasted vegetables and a herb butter sauce.', 520, 36, 8, ['Fish', 'Dairy'], 'Salmon, courgette, red pepper, red onion, butter, dill, parsley, lemon'],
  'k-nicoise':    ['Avocado & Halloumi Salad', 'Grilled halloumi, avocado, mixed leaves, red onion and pomegranate.', 480, 22, 9, ['Dairy'], 'Halloumi, avocado, mixed leaves, red onion, pomegranate, mint, olive oil', true],
  'veg-paneer':   ['Paneer Tikka Skillet', 'Charred paneer, peppers and tomatoes in a smoky tikka spice with fresh basil.', 500, 28, 18, ['Dairy'], 'Paneer, red and green peppers, tomatoes, onion, tikka spices, yoghurt, basil'],
  'meal-5':       ['Spicy Tomato Penne', 'Whole wheat penne, slow-cooked tomato sauce, basil and parmesan.', 520, 22, 64, ['Gluten', 'Dairy'], 'Wholewheat penne, tomatoes, garlic, chilli, basil, parmesan, olive oil'],
  'v-chickpea':   ['Mediterranean Chickpea Bowl', 'Chickpeas, cucumber, tomatoes, olives, herbs and toasted pita.', 470, 17, 52, ['Gluten'], 'Chickpeas, cucumber, tomatoes, red onion, olives, parsley, mint, wholewheat pita, lemon', true],
  'v-jar':        ['Tofu Quinoa Jar Salad', 'Layers of quinoa, tomatoes, red cabbage, avocado and marinated tofu.', 430, 21, 40, ['Soy'], 'Quinoa, marinated tofu, tomatoes, red cabbage, avocado, sweetcorn, lime', true],
  'k-skewers':    ['Chargrilled Chicken Skewers', 'Herb-marinated chicken and lamb skewers with charred peppers, aubergine and garlic yoghurt.', 520, 45, 8, ['Dairy'], 'Chicken thigh, lamb, red pepper, aubergine, garlic, oregano, olive oil, Greek yoghurt'],
  'k-rocket':     ['Sirloin & Rocket Salad', 'Sliced sirloin over rocket and cherry tomatoes with shaved parmesan and balsamic.', 470, 40, 7, ['Dairy'], 'Beef sirloin, rocket, cherry tomatoes, parmesan, olive oil, balsamic vinegar', true],
  'v-rainbow':    ['Rainbow Build-Your-Own Bowl', 'Pick your base, beans, greens and toppings from a dozen fresh vegetables.', 410, 16, 46, [], 'Brown rice, black beans, kale, carrot, beetroot, red pepper, sweetcorn, cucumber, lime dressing']
};

const MENUS = [
  ['protein',    'High protein',  '35–46g protein in every meal.', ['hp-chicken', 'meal-2', 'meal-3', 'hp-burrito', 'hp-shrimp', 'hp-wrap']],
  ['lowcarb',    'Low carb',      'Under 30g carbs in every meal.', ['meal-1', 'lc-poke', 'lc-kale', 'plan-lowcarb', 'meal-4', 'lc-herb']],
  ['keto',       'Keto friendly', 'Under 10g carbs in every meal.', ['plan-keto', 'k-curry', 'k-steak', 'k-avocado', 'meal-6', 'k-nicoise', 'k-skewers', 'k-rocket']],
  ['vegetarian', 'Vegetarian',    'No meat or fish.', ['veg-paneer', 'k-nicoise', 'meal-4', 'lc-kale', 'meal-5', 'lc-herb']],
  ['vegan',      'Vegan',         '100% plant-based.', ['meal-1', 'v-chickpea', 'plan-lowcarb', 'v-jar', 'k-avocado', 'v-rainbow']],
  ['glutenfree', 'Gluten free',   'No wheat, barley or rye.', ['hp-chicken', 'meal-2', 'plan-keto', 'k-curry', 'hp-burrito', 'meal-6', 'k-skewers', 'k-rocket']],
  ['calorie',    'Calorie smart', 'Every meal under 450 kcal.', ['lc-herb', 'lc-kale', 'meal-4', 'plan-lowcarb', 'meal-2', 'meal-1']]
];

const NEW_THIS_WEEK = ['hp-chicken', 'meal-3', 'hp-shrimp', 'lc-poke', 'k-curry', 'veg-paneer', 'v-chickpea', 'v-jar'];
const ALLERGENS = ['Nuts', 'Dairy', 'Gluten', 'Eggs', 'Fish', 'Shellfish', 'Soy', 'Sesame'];
const WEEK = [['Mon', 21], ['Tue', 22], ['Wed', 23], ['Thu', 24], ['Fri', 25], ['Sat', 26], ['Sun', 27]];
const MEAL_TYPES = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner']];
const PRICES = { weekly: 119, perMeal: 10.5, discount: 0.10, minBuild: 5 };

// Weekly plan: the chef's set menu for this week (customers pick their 14 meals from these)
const SET_MENU = ['hp-chicken', 'meal-3', 'hp-burrito', 'lc-poke', 'plan-lowcarb', 'k-curry', 'k-steak', 'veg-paneer', 'v-chickpea', 'meal-6'];

// Weekly plan: the chef plans the week for each diet (7 dishes, each served twice)
const WEEKLY_TRACKS = [
  ['protein',    'High protein',  '30g+ protein in every meal.',     ['hp-chicken', 'meal-2', 'meal-3', 'hp-burrito', 'hp-shrimp', 'hp-wrap', 'lc-poke']],
  ['keto',       'Keto friendly', 'Under 10g carbs in every meal.',  ['plan-keto', 'k-curry', 'k-steak', 'meal-6', 'k-nicoise', 'k-skewers', 'k-rocket']],
  ['vegetarian', 'Vegetarian',    'No meat or fish.',                ['veg-paneer', 'k-nicoise', 'meal-4', 'lc-kale', 'meal-5', 'meal-1', 'v-chickpea']],
  ['calorie',    'Calorie smart', 'Every meal under 450 kcal.',      ['lc-herb', 'lc-kale', 'meal-4', 'plan-lowcarb', 'meal-2', 'meal-1', 'v-rainbow']]
];

// One-line taglines for dish cards
const TAGLINES = {
  'hp-chicken': 'Lemon herb chicken, roast veg', 'meal-2': 'Seared beef, crisp leaves', 'meal-3': 'Classic Caesar, roast chicken',
  'hp-burrito': 'Spiced chicken, beans, salsa', 'hp-shrimp': 'King prawns, chilli, garlic', 'hp-wrap': 'Spiced chicken, garlic sauce',
  'meal-1': 'Roast veg, quinoa, tahini', 'lc-poke': 'Salmon, edamame, sesame', 'lc-kale': 'Kale, roast chickpeas, lemon',
  'plan-lowcarb': 'Greens, avocado, herb sauce', 'meal-4': 'Soft egg, avocado, spinach', 'lc-herb': 'Fresh herbs, feta, walnuts',
  'plan-keto': 'Salmon in creamy spinach', 'k-curry': 'Coconut, ginger and turmeric', 'k-steak': 'Sirloin, greens, garlic butter',
  'k-avocado': 'Avocado, nuts, chilli lime', 'meal-6': 'Salmon, herb butter, veg', 'k-nicoise': 'Grilled halloumi, avocado',
  'veg-paneer': 'Smoky paneer with peppers', 'meal-5': 'Penne in spicy tomato', 'v-chickpea': 'Chickpeas, hummus, crunchy veg',
  'v-jar': 'Tofu, quinoa, layered veg', 'k-skewers': 'Chicken and lamb, garlic dip', 'k-rocket': 'Sirloin, rocket, parmesan',
  'v-rainbow': 'Colourful veg, grains, dressing'
};
