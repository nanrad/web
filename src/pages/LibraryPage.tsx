import { useNavigate } from 'react-router-dom';
import { RecipeList } from '../components/recipe/RecipeList';
import { Button } from '../components/ui/Button';

export function LibraryPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Recipe Library</h1>
        <Button onClick={() => navigate('/')}>+ New Recipe</Button>
      </div>
      <RecipeList />
    </div>
  );
}
