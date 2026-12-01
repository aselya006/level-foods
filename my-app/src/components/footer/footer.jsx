import { NavLink } from 'react-router-dom';
import './footer.css'
import level from '../../img/level.svg'

function Footer() {
    return (
        <header className='footer'>
            <div className='ask'>
                <div className='nev'>
                <NavLink className='click' >О компании</NavLink>
                <NavLink  className='click'>Товары</NavLink>
                <NavLink  className='click'>Сертификаты</NavLink>
                </div>
               
                <div className='rev'>
                  <img src={level} alt="" />
                  </div>
                    <div>
                    <h3>8-939-748-21-49 8-917-924-11-89</h3>
                    <NavLink>level.food2023@yandex.ru</NavLink>
                    <h3>Республика Татарстан, г <br /> Казань, ул Родины, зд. 2 к. <br /> 3, помещ. 207</h3>
                    <h2>ООО "ЛЕВЕЛ ФУД"</h2>
                </div>
            </div>
        </header>
    )
}

export default Footer;