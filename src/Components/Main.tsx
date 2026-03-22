import Card from "./Card";
import type { CardData } from "../types/card";
import { useState } from "react";

const initialCards: CardData[] = [
    { id: 1, title: "Card 1", description: "Descrição do card 1" },
    { id: 2, title: "Card 2", description: "Descrição do card 2" },
    { id: 3, title: "Card 3", description: "Descrição do card 3" },
];

const Main = () => {

    const [cards, setCards] = useState<CardData[]>(initialCards);
    const [filter, setFilter] = useState("");

    const addCard = () => {
        const nextId =
            cards.length > 0 ? Math.max(...cards.map((card) => card.id)) + 1 : 1;

        const newCard: CardData = {
            id: nextId,
            title: `Card ${nextId}`,
            description: `Descrição do card ${nextId}`,
        };
        setCards([...cards, newCard]);
    };

    const removeCard = (id: number) => {
        setCards((prevCards) => prevCards.filter((card) => card.id !== id));
    };

    const filteredCards = cards.filter((card) =>
        card.title.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <>
            <input
                type="text"
                placeholder="Filtrar por título..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />
            <button onClick={addCard}>Adicionar Card</button>
            {filteredCards.map((item) => (
                <Card
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    onRemove={removeCard}
                />
            ))}
        </>
    );
};

export default Main;