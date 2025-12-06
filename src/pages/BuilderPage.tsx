import { RecipeBuilder } from '../components/recipe/RecipeBuilder';

export function BuilderPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Recipe Builder</h1>
      <RecipeBuilder />
    </div>
  );
}
