import style from './Card.module.scss'

function Card(props) {
    return (
        <div className={style.blok}>
            <img src={props.img} />
            <h4>{props.textH4}</h4>
            <p className={style.textP}>{props.textP}</p>
        </div>
    )
}

export default Card