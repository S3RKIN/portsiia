import type { Recipe } from '../core/types.ts';
import { scaleRecipe } from '../core/scale.ts';
import { formatAmount } from '../core/format.ts';

const pancakes: Recipe = {
  title: 'Млинці',
  servings: 4,
  ingredients: [
    { name: 'борошно', amount: 200, unit: 'g' },
    { name: 'яйця', amount: 2, unit: 'pcs' },
    { name: 'сіль', amount: null, unit: null },
  ],
};

type ScaledRecipeProps = {
  recipe: Recipe;
};
/**Компонент який виводить рецепт */
function ScaledRecipe({recipe}: ScaledRecipeProps){
 
  const scaled = scaleRecipe(recipe, 6);
  return <div>
    <h2>Рецепт: {recipe.title}</h2>
    <h3>порцій: {scaled.servings}</h3>
    <ul>{showIngredients(scaled)}</ul>
  </div>
} 

/**Виводить інгредієнти */
const showIngredients = function (recipe: Recipe){
  return recipe.ingredients.map((ingr)=>(
    <li key={ingr.name}>
      {ingr.name} {formatAmount(ingr)}
    </li>
  ))
}

export function App() {
  return (
    <main>
      <h1>Порція</h1>
      <ScaledRecipe recipe={pancakes}/>
    </main>
  );
}
