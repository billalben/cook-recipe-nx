export interface FilterOption {
  readonly value: string;
  readonly label: string;
}

export interface FilterSection {
  readonly key: string;
  readonly label: string;
  readonly type: "radio" | "checkbox";
  readonly options: readonly FilterOption[];
}

/** Meal types in display order (home tabs, sidebar filter, defaults). */
export const MEAL_TYPES = [
  { value: "breakfast", label: "Breakfast" },
  { value: "lunch", label: "Lunch" },
  { value: "dinner", label: "Dinner" },
  { value: "snack", label: "Snack" },
  { value: "teatime", label: "Teatime" },
] as const satisfies readonly FilterOption[];

export type MealType = (typeof MEAL_TYPES)[number]["value"];

export const MEAL_TYPE_VALUES: readonly MealType[] = MEAL_TYPES.map(
  (meal) => meal.value,
);

/** Meal types requested when `/recipes` is opened without any filter. */
export const DEFAULT_MEAL_TYPES = MEAL_TYPE_VALUES;

export const FILTER_DATA = [
  {
    key: "time",
    label: "Cooking Time",
    type: "radio",
    options: [
      { value: "1-10", label: "< 10 mins" },
      { value: "10-25", label: "10 - 25 mins" },
      { value: "25-45", label: "25 - 45 mins" },
      { value: "45-90", label: "45 - 90 mins" },
      { value: "90+", label: "> 90 mins" },
    ],
  },
  {
    key: "ingr",
    label: "Ingredients",
    type: "radio",
    options: [
      { value: "1-5", label: "1 - 5" },
      { value: "5-10", label: "5 - 10" },
      { value: "10-15", label: "10 - 15" },
      { value: "15-20", label: "15 - 20" },
      { value: "20+", label: "> 20" },
    ],
  },
  {
    key: "calories",
    label: "Calories",
    type: "radio",
    options: [
      { value: "0-100", label: "< 100" },
      { value: "100-300", label: "100 - 300" },
      { value: "300-500", label: "300 - 500" },
      { value: "500-700", label: "500 - 700" },
      { value: "700-900", label: "700 - 900" },
      { value: "900-1100", label: "900 - 1100" },
      { value: "1100+", label: "> 1100" },
    ],
  },
  {
    key: "diet",
    label: "Diet",
    type: "checkbox",
    options: [
      { value: "balanced", label: "Balanced" },
      { value: "high-fiber", label: "High Fiber" },
      { value: "high-protein", label: "High Protein" },
      { value: "low-carb", label: "Low Carb" },
      { value: "low-fat", label: "Low Fat" },
      { value: "low-sodium", label: "Low Sodium" },
    ],
  },
  {
    key: "health",
    label: "Health",
    type: "checkbox",
    options: [
      { value: "alcohol-cocktail", label: "Alcohol Cocktail" },
      { value: "alcohol-free", label: "Alcohol Free" },
      { value: "celery-free", label: "Celery Free" },
      { value: "crustacean-free", label: "Crustacean Free" },
      { value: "dairy-free", label: "Dairy Free" },
      { value: "dash", label: "DASH" },
      { value: "egg-free", label: "Egg Free" },
      { value: "fish-free", label: "Fish Free" },
      { value: "fodmap-free", label: "FODMAP Free" },
      { value: "gluten-free", label: "Gluten Free" },
      { value: "immuno-supportive", label: "Immuno Supportive" },
      { value: "keto-friendly", label: "Keto Friendly" },
      { value: "kidney-friendly", label: "Kidney Friendly" },
      { value: "kosher", label: "Kosher" },
      { value: "low-potassium", label: "Low Potassium" },
      { value: "low-sugar", label: "Low Sugar" },
      { value: "lupine-free", label: "Lupine Free" },
      { value: "mediterranean", label: "Mediterranean" },
      { value: "mollusk-free", label: "Mollusk Free" },
      { value: "mustard-free", label: "Mustard Free" },
      { value: "no-oil-added", label: "No Oil Added" },
      { value: "paleo", label: "Paleo" },
      { value: "peanut-free", label: "Peanut Free" },
      { value: "pescatarian", label: "Pescatarian" },
      { value: "pork-free", label: "Pork Free" },
      { value: "red-meat-free", label: "Red Meat Free" },
      { value: "sesame-free", label: "Sesame Free" },
      { value: "shellfish-free", label: "Shellfish Free" },
      { value: "soy-free", label: "Soy Free" },
      { value: "sugar-conscious", label: "Sugar Conscious" },
      { value: "sulfite-free", label: "Sulfite Free" },
      { value: "tree-nut-free", label: "Tree Nut Free" },
      { value: "vegan", label: "Vegan" },
      { value: "vegetarian", label: "Vegetarian" },
      { value: "wheat-free", label: "Wheat Free" },
    ],
  },
  {
    key: "mealType",
    label: "Meal Type",
    type: "checkbox",
    options: MEAL_TYPES,
  },
  {
    key: "dishType",
    label: "Dish Type",
    type: "checkbox",
    options: [
      { value: "alcohol cocktail", label: "Alcohol Cocktail" },
      { value: "biscuits and cookies", label: "Biscuits and Cookies" },
      { value: "bread", label: "Bread" },
      { value: "cereals", label: "Cereals" },
      { value: "condiments and sauces", label: "Condiments and Sauces" },
      { value: "desserts", label: "Desserts" },
      { value: "drinks", label: "Drinks" },
      { value: "egg", label: "Egg" },
      { value: "ice cream and custard", label: "Ice Cream and Custard" },
      { value: "main course", label: "Main Course" },
      { value: "pancake", label: "Pancake" },
      { value: "pasta", label: "Pasta" },
      { value: "pastry", label: "Pastry" },
      { value: "pies and tarts", label: "Pies and Tarts" },
      { value: "pizza", label: "Pizza" },
      { value: "preps", label: "Preps" },
      { value: "preserve", label: "Preserve" },
      { value: "salad", label: "Salad" },
      { value: "sandwiches", label: "Sandwiches" },
      { value: "seafood", label: "Seafood" },
      { value: "soup", label: "Soup" },
      { value: "special occasions", label: "Special Occasions" },
      { value: "starter", label: "Starter" },
      { value: "sweets", label: "Sweets" },
    ],
  },
  {
    key: "cuisineType",
    label: "Cuisine Type",
    type: "checkbox",
    options: [
      { value: "american", label: "American" },
      { value: "asian", label: "Asian" },
      { value: "british", label: "British" },
      { value: "caribbean", label: "Caribbean" },
      { value: "central europe", label: "Central Europe" },
      { value: "chinese", label: "Chinese" },
      { value: "eastern europe", label: "Eastern Europe" },
      { value: "french", label: "French" },
      { value: "greek", label: "Greek" },
      { value: "indian", label: "Indian" },
      { value: "italian", label: "Italian" },
      { value: "japanese", label: "Japanese" },
      { value: "korean", label: "Korean" },
      { value: "kosher", label: "Kosher" },
      { value: "mediterranean", label: "Mediterranean" },
      { value: "mexican", label: "Mexican" },
      { value: "middle eastern", label: "Middle Eastern" },
      { value: "nordic", label: "Nordic" },
      { value: "south american", label: "South American" },
      { value: "south east asian", label: "South East Asian" },
      { value: "world", label: "World" },
    ],
  },
] as const satisfies readonly FilterSection[];

export type FilterKey = (typeof FILTER_DATA)[number]["key"];

type OptionValueOf<K extends FilterKey> = Extract<
  (typeof FILTER_DATA)[number],
  { key: K }
>["options"][number]["value"];

export type HealthLabel = OptionValueOf<"health">;
export type DietLabel = OptionValueOf<"diet">;

/** URL params that count as an active filter on `/recipes`. */
export const FILTER_KEYS: readonly string[] = [
  ...FILTER_DATA.map((section) => section.key),
  "q",
];

/** A home-page preference tag; each links to `/recipes?<key>=<value>`. */
export type PreferenceTag =
  { key: "health"; value: HealthLabel } | { key: "diet"; value: DietLabel };

/** Curated order of preference tags shown on the home page. */
export const PREFERENCE_TAGS: readonly PreferenceTag[] = [
  { key: "health", value: "vegetarian" },
  { key: "health", value: "vegan" },
  { key: "health", value: "gluten-free" },
  { key: "health", value: "dairy-free" },
  { key: "health", value: "keto-friendly" },
  { key: "health", value: "paleo" },
  { key: "health", value: "kosher" },
  { key: "health", value: "pescatarian" },
  { key: "health", value: "low-sugar" },
  { key: "diet", value: "low-fat" },
  { key: "diet", value: "low-carb" },
  { key: "diet", value: "high-protein" },
  { key: "diet", value: "high-fiber" },
  { key: "diet", value: "low-sodium" },
  { key: "health", value: "sugar-conscious" },
  { key: "health", value: "no-oil-added" },
  { key: "health", value: "immuno-supportive" },
  { key: "health", value: "mediterranean" },
  { key: "health", value: "dash" },
  { key: "health", value: "egg-free" },
  { key: "health", value: "fish-free" },
  { key: "health", value: "shellfish-free" },
  { key: "health", value: "peanut-free" },
  { key: "health", value: "tree-nut-free" },
  { key: "health", value: "soy-free" },
  { key: "health", value: "wheat-free" },
  { key: "health", value: "red-meat-free" },
  { key: "health", value: "pork-free" },
  { key: "health", value: "fodmap-free" },
  { key: "health", value: "kidney-friendly" },
  { key: "health", value: "low-potassium" },
  { key: "health", value: "alcohol-free" },
  { key: "health", value: "celery-free" },
  { key: "health", value: "crustacean-free" },
  { key: "health", value: "mollusk-free" },
  { key: "health", value: "mustard-free" },
  { key: "health", value: "sesame-free" },
  { key: "health", value: "sulfite-free" },
  { key: "health", value: "lupine-free" },
];

const OPTION_LABELS = new Map<string, string>(
  FILTER_DATA.flatMap((section) =>
    section.options.map(
      (option) => [`${section.key}:${option.value}`, option.label] as const,
    ),
  ),
);

/** Human label for a filter value, e.g. `("health", "dash") -> "DASH"`. */
export function getFilterLabel(key: FilterKey, value: string): string {
  return (
    OPTION_LABELS.get(`${key}:${value}`) ??
    value.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}
