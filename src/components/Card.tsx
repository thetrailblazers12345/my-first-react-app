type CardProps = {
    title: string;
    description: string;
    cardClass: string;
}

function Card({ title, description, cardClass }: CardProps) {

    return (
        <div className={`card ${cardClass}`}>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default Card;