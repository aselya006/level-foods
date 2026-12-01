import { useState } from 'react';
import './App.css';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import DetailPage from './pages/detail-page/detail-page';
import HomePage from './pages/home-page/home-page';
import { Routes, Route } from 'react-router-dom';
import CartPage from './pages/cart -page/cart-page';

function App() {

  const [cart, setCart] = useState([])

  function AddToCart(item, count) {
    const inCart = cart.find((i) => i.id === item.id)
    if(inCart){
      setCart(cart.map(i => i.id === item.id ? {...i, count: i.count + count} : i))
    } else {
      setCart([...cart, {...item, count: count }])
    }
  }
  console.log(cart)

  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path='/' element={ <HomePage/>}/>
        <Route path='/detail/:id' element={<DetailPage AddToCart={AddToCart}/>} />
        <Route path='/cart' element={<CartPage cart={cart} />}/>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
