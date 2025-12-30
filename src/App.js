
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import Service from './pages/Service'
import Clients from './pages/Clients'
import Portfolio from './pages/Portfolio'
import Home from './pages/Home';
import Header from './pages/Header';
import Counter from './pages/Count';
import ThemeToggle from './pages/ThemeToggle';
function App() {
  return (
    <div className="App">
       <BrowserRouter>  
         <Header/>
               <Routes  >
              <Route path='/' element={<Home/>}/>
              <Route path='/products' element={<Products/>} />
              <Route path='/service' element={<Service/>}/>
              <Route path='/clients' element={<Clients/>}/>
              <Route path='/portfolio' element={<Portfolio/>}/>
               <Route path='/counter' element={<Counter/>}/>
                <Route path='/themeToggle' element={<ThemeToggle/>}/>
               </Routes> 
                
              
            </BrowserRouter>
            
    </div>
  );
}

export default App;
