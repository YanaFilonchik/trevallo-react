import style from './CardTop.module.scss'
import imgNavig from '../images/navigation.svg'
function CardTop(props) {
    return (
        <div class={style.slider}>
            <img src={props.img}/>
                <div class={style.text}>
                    <p>{props.country}</p>
                    <p>{props.price}</p>

                </div>
                <div class={style.positon}>
                    <img src={imgNavig}/>
                        <p>{props.day}</p>
                </div>
        </div>
    )
}

export default CardTop