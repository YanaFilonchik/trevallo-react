import { useState } from 'react'
import style from './App.module.scss'
import logo from './images/Travello.png'
import logoFooter from './images/Group590.png'
import img1 from './images/Traveller1.png'
import image_1 from './images/Image_1.png'
import img27 from './images/image27.png'
import img28 from './images/image28.png'
import img29 from './images/image29.png'
import img30 from './images/image30.png'
import img31 from './images/image31.png'
import img_48 from './images/Group_48.png'
import img_49 from './images/Group49.svg'
import img_50 from './images/Group50.svg'
import img_51 from './images/Group51.svg'
import img_7 from './images/Group7.svg'
import img_12 from './images/Group12.svg'
import img_11 from './images/Group11.svg'
import vector1 from './images/Vector1.png'
import vector2 from './images/Vector2.svg'
import vector3 from './images/Vector3.svg'
import imgPlay from './images/Polygon-1.svg'
import imgTop1 from './images/topImg1.png'
import imgTop2 from './images/topImg2.jpg'
import imgTop3 from './images/topImg3.png'
import Card from './component/Card'
import CardTop from './component/CardTop'


function App() {
  const [count, setCount] = useState(0)
  const sectionService = [{ img: img_48, textH4: 'Calculated Weather', textP: 'Built Wicket longer admire do barton vanity itself do in it.' },
  { img: img_50, textH4: 'Best Flights', textP: 'Engrossed listening. Park gate sell they west hard for the.' },
  { img: img_51, textH4: 'Local Events', textP: 'Barton vanity itself do in it. Preferd to men it engrossed listening. ' },
  { img: img_49, textH4: 'Customization', textP: 'We deliver outsourced aviation services for military customers.' }
  ]
  const sectionTop = [{ img: imgTop1, country: "Rome, Italty", price: "$5,42k", day: "10 Days Trip" },
  { img: imgTop2, country: "London, UK", price: "$4,2k", day: "12 Days Trip" },
  { img: imgTop3, country: "Full Europe", price: "$15k", day: "28 Days Trip" }
  ]

  return (
    <>
      <header className={style.contentHeader}>
        <img className={style.logo} src={logo}></img>
        <nav className={style.navHeader}>
          <button >Hotels</button>
          <button >Flights</button>
          <button >Bookings</button>
          <button >Login</button>
          <button className={style.btnBorder}>Sign up</button>
          <button >EN
            <img className={style.vector} src={vector1}></img>
          </button>
        </nav>
      </header>
      <main>
        <section className={style.firstSection}>
          <div className={style.textContent}>
            <h4>Best Destinations around the world</h4>
            <h1>Travel, enjoy
              and live a new
              and full life</h1>
            <p>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
            <div className={style.btnContent}>
              <button>Find out more</button>
              <button>
                <div>
                  <img src={imgPlay}></img>
                </div>
                Play Demo
              </button>
            </div>
          </div>
          <div>
            <img className={style.img} src={img1}></img>
          </div>
        </section>

        <section className={style.sectionCategory}>
          <p className={style.TopTitleSection}>CATEGORY</p>
          <p className={style.TitleSection}>We Offer Best Services</p>
          <div className={style.contener}>
            {sectionService.map((el) => <Card img={el.img} textH4={el.textH4} textP={el.textP} />)}
          </div>
        </section>

        <section className={style.topSelling}>
          <p className={style.TopTitleSection}>Top Selling</p>
          <p className={style.TitleSection}>Top Destinations</p>
          <div className={style.content}>
            {sectionTop.map((el) => <CardTop img={el.img} country={el.country} price={el.price} day={el.day} />)}
          </div>
        </section>

        <section className={style.sectionBook}>
          <div className={style.blokLeft}>
            <p className={style.TopTitleSection}>Easy and Fast</p>
            <p className={style.TitleSection}>Book your next trip <br />in 3 easy steps</p>
            <div className={style.contener}>
              <div>
                <img src={img_7} />
                <p>Choose Destination<br /><span>Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Urna, tortor tempus. </span></p>
              </div>
              <div>
                <img src={img_12} />
                <p>Make Payment<br /><span>Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Urna, tortor tempus. </span></p>
              </div>
              <div>
                <img src={img_11} />
                <p>Reach Airport on Selected Date<br /><span>Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Urna, tortor tempus. </span></p>
              </div>
            </div>
          </div>
          <div className={style.imgTrip}>
            <img src={image_1} />
          </div>
        </section>

        <section className={style.testimonials}>
          <div className={style.blokLeft}>
            <p className={style.TopTitleSection}>Testimonials</p>
            <p className={style.TitleSection}>What People Say
              About Us.</p>
          </div>
          <div className={style.blokRight}>
            <div className={style.btn}>
              <div>
                <img src={vector2} />
              </div>
              <div>
                <img src={vector3} />
              </div>
            </div>
            <div className={style.review}>
              <p>“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew
                next. Of believed or diverted no.”</p>
              <p>Mike taylor</p>
              <p>Lahore, Pakistan</p>
            </div>
          </div>
        </section>


        <section className={style.logos}>
          <div><img src={img27} /></div>
          <div><img src={img28} /></div>
          <div><img src={img29} /></div>
          <div><img src={img30} /></div>
          <div><img src={img31} /></div>
        </section>



        <section className={style.subscribe_section}>
          <div className={style.contener}>
            <p>Subscribe to get information, latest news and other
              interesting offers about Jadoo</p>
            <div>
              <input type="text" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div>
          <img src={logoFooter} />
          <p>Book your trip in minute, get full <br />
            Control for much longer.
          </p>
        </div>
        <div>
          <nav>
            <h5>Company</h5>
            {['About', 'Careers', 'Mobile'].map(el=><p>{el}</p>)}
          </nav>
          <nav>
            <h5>Contact</h5>
            {['Help/FAQ', 'Press', 'Affilates'].map(el=><p>{el}</p>)}
          </nav>
          <nav>
            <h5>More</h5>
            {['Airlinefees/FAQ', 'Airline', 'Low fare tips'].map(el=><p>{el}</p>)}
          </nav>
        </div>
      </footer>

    </>
  )
}

export default App
