import { useEffect, type FormEvent } from 'react';

export type DifficultyFilter = 'All' | 'Easy' | 'Medium';

interface SearchFormProps {
  query: string;
  difficulty: DifficultyFilter;
  onQueryChange: (query: string) => void;
  onDifficultyChange: (difficulty: DifficultyFilter) => void;
  onSubmit: () => void;
  onClear: () => void;
}

export default function SearchForm({
  query,
  difficulty,
  onQueryChange,
  onDifficultyChange,
  onSubmit,
  onClear,
}: SearchFormProps) {
  useEffect(() => {
    window.localStorage.setItem('recipe-catalog:last-query', query);
  }, [query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-form__query">
        <label htmlFor="recipe-query">Search recipes</label>
        <input
          id="recipe-query"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Try pasta, curry, or a favorite ingredient"
        />
      </div>
      <div className="search-form__difficulty">
        <label htmlFor="recipe-difficulty">Difficulty</label>
        <select
          id="recipe-difficulty"
          value={difficulty}
          onChange={(event) =>
            onDifficultyChange(event.target.value as DifficultyFilter)
          }
        >
          <option value="All">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
        </select>
      </div>
      <div className="search-form__actions">
        <button className="button button--primary" type="submit">
          Search
        </button>
        <button
          className="button button--quiet"
          type="button"
          onClick={onClear}
        >
          Clear
        </button>
      </div>
    </form>
  );
}
