import SearchBar from './components/searchBar';
import { useProductSearchStream } from './hooks/useProductSearch';
import SourceCard from './components/sourceCard';
import InfoTooltip from './components/infoToolTip';
import './App.css'

const SOURCE_ORDER = ["retrotrac", "parteequipos", "servi", "agrocosta", "catekom"];

function App() {
  const { results, loading, error, search } = useProductSearchStream();

  return (
    <div className="App">
      <div className="header">        
        <SearchBar onSearch={ search } />
        <InfoTooltip />
      </div>
      <div className="body">
        {loading && <p>Buscando...</p>}
        {error && <p>Error: {error}</p>}
        {results && (
          <div className="results">
            {Object.entries(results).map(([reference, sources]) => (            
              <div key={reference} className="reference-group">
                {SOURCE_ORDER.map((source) => {
                  const state = sources[source];
                  return (
                    <SourceCard key={source} source={source} products={state?.products} error={state?.error} pending={!state} />
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App;