import Navbar from './components/Navbar'
import Manager from './components/Manager'
import { Toaster} from 'react-hot-toast';
import './App.css'

function App() {
  return (
    <>
      <Toaster position='bottom-right' />

      <Navbar/>
      <Manager/>
    </>
  )
}

export default App
