import SearchBar from './components/searchBar'
import { useProductSearch } from './hooks/useProductSearch'
import SourceCard from './components/sourceCard'
import './App.css'

function App() {
  const { results, loading, error, search } = useProductSearch();

  return (
    <div className="App">
      <div className="header">
        <SearchBar onSearch={ search } />
      </div>
      <div className="body">
        {loading && <p>Buscando...</p>}
        {error && <p>Error: {error}</p>}
        {results && (
          <div className="results">
            {Object.entries(results).map(([source, products]) => (
              <SourceCard key={source} source={source} products={products} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App