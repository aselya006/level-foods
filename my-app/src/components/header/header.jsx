import './header.css'
import logo from '../../img/logo.svg'
import { Link, NavLink } from 'react-router-dom';

function Header() {
    return (
        <header className='header'>
             <div className='desktop'>
                <img src={logo} alt="" />
                <div className='nav'>
                    <NavLink className='link'>о кампании</NavLink>
                    <NavLink className='link'>товары</NavLink>
                    <NavLink className='link'>сертификаты</NavLink>
                </div>
                <div className='b-right'>
                    <NavLink className='link' to='/cart'>карзина</NavLink>
                    <button>Сделать заказ</button>
                </div>
             </div>
             <div className='mobile'>
                <img src={logo} alt="" />
             </div>
        </header>
    )
}

export default Header;