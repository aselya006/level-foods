import './home-page.css'
import mac from '../../img/mac.svg'
import arrow from '../../img/arrow.svg'
import { NavLink } from 'react-router-dom'
import { product } from '../../data'
import Card from '../../components/card/card'
import prod from '../../img/prod.svg'
import logo4 from '../../img/logo4.svg'
import logo5 from '../../img/logo5.svg'
import frame from '../../img/frame.svg'
import photo from '../../img/photo.svg'
import food from '../../img/food.svg'
import foods from '../../img/foods.svg'

function HomePage() {

    const blocks = [
        { title: 'Профессионализм', desc: 'Квалифицированные сотрудники с многолетним опытом работы ' },
        { title: 'Цена-качество', desc: 'Оптимальное соотношение стоимости и качества премиальной продукции' },
        { title: 'Опт и розница', desc: 'Работаем как с оптовыми поставками, так и с розничной доставкой' },
        { title: 'Гарантии', desc: 'Долгосрочные гарантии на свежесть и качество продукции' },
        { title: 'Особые условия', desc: 'Специальные условия для постоянных клиентов и партнеров' },
        { title: 'Высокий сервис', desc: 'Индивидуальный подход и высокий уровень обслуживания клиентов' },
    ]



    return (
        <div className='main'>
            <div className='main-container'>
                <div className='block-left'>
                    <h1>Level food - ваши качественные поставки премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в
                        сфере ресторанного бизнеса (Horeca) с
                        индивидуальным подходом к каждому клиенту</p>
                    <button>сделай заказ</button>
                </div>
                <img src={mac} alt="" />
            </div>
            <div className='second-container'>
                {
                    blocks.map((item) => {
                        return (
                            <div className='item'>
                                <img src={arrow} alt="" />
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        )
                    })
                }
            </div>
            <div className='product'>
                <div className='product-title'>
                    <h2>товары</h2>
                    <NavLink>смотреть все</NavLink>
                </div>
                <div className='product-item'>
                    {
                        product.map((item) => <Card data={item} />)
                    }
                </div>
            </div>

            <div className='product-i'>
                <h2>Ваше лучшее мясо - здесь!</h2>
                <div className='product-it'>
                    <p>     Level Food — это синоним премиального качества <br /> и широкого ассортимента мясной продукции.
                        Мы гордимся <br /> тем,что предлагаем нашим клиентам только лучшее мясо,<br />
                        соответствующее высочайшим стандартам.
                        Каждый продукт <br /> проходит строгий контроль качества,
                        чтобы вы могли быть <br /> уверены в его свежести, вкусе и пользе.</p>
                    <img src={prod} alt="" />
                </div>
                <div>
                    <div className='logod'>
                        <img src={logo4} alt="" />
                        <p> Разнообразие продукции позволяет удовлетворить запросы <br />
                            даже самых взыскательных клиентов. Мы предлагаем как <br />
                            оптовые поставки для ресторанов и предприятий HoReCa,<br />
                            так и розничные заказы для частных клиентов. Благодаря <br />
                            собственному логистическому парку и складу в Казани, мы<br />
                            обеспечиваем быструю доставку и всегда поддерживаем <br /> оптимальный запас
                            продукции.

                            Level Food — это не просто поставщик мяса,
                            это гарантия <br /> качества, свежести и высокого сервиса.
                            Мы ценим каждого <br />клиента и стремимся предложить лучшее,
                            чтобы ваши блюда <br /> всегда были безупречными.</p>
                    </div>
                </div>
                <div className='level-ft'>
                    <img src={logo5} alt="" />
                    <img src={frame} alt="" />
                </div>
            </div>
            <div className='my'>
                <h2>Наш мастер-класс - как это было?</h2>
                <div className='key'>
                    <img src={photo} alt="" />
                </div>
            </div>
            <div className='me'>
                <h2>Где мы находимся?</h2>
                <div className='met'>
                    <h3>Адрес</h3>
                    <h3>Как нас найти?</h3>
                </div>
                <p>Улица Родины, 2​207 офис; 2 этаж Родина м-н,  Советский район, Казань, <br /> 420087</p>
            </div>
            <div className='sert'>
                <img src={food} alt="" />
                <img src={foods} alt="" />
            </div>

        </div>
    )
}

export default HomePage;