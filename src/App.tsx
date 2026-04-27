import ServiceList from './components/ServiceList'
import ServiceForm from './components/ServiceForm'
import './App.css'

function App() {
  return (
    <div>
      <h1>Управление услугами</h1>
      <ServiceForm />
      <ServiceList />
    </div>
  )
}

export default App