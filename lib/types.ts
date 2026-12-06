export type {
  EdamamImage,
  EdamamImages,
  RecipeIngredient,
  Recipe,
  CardHit as Hit,
  NextLink,
  EdamamResponse,
} from "@/lib/schemas";

export interface CardRecipe {
  id: string;
  title: string;
  image: string;
  cookingTime: number;
}

export const CARD_FIELDS = ["uri", "label", "image", "totalTime"] as const;
