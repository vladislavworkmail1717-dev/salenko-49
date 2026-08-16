import FishProfile from './components/FishProfile'
import './App.css'

function App() {
  return (
    <div className="app">
      <h1 className="app__title">🐟 Aquariumix — Профіль мешканця</h1>
      <FishProfile fishId={1} />
    </div>
  )
}

export default App
