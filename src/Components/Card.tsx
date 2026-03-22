import type { CardData } from "../types/card";
type CardProps = CardData & {
    // Aqui você pode adicionar outras propriedades específicas do Card, se necessário
    onRemove: (id: number) => void; // Exemplo de função para remover um card
};
const Card = ({id,title, description, onRemove}: CardProps) => {
    return(
        <article>
            <h3>{title}</h3>
            <p>{description}</p>
            <button onClick={() => onRemove(id)}>Remover</button>
        </article>
    )
}

export default Card;