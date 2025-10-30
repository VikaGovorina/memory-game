import { useCallback, useEffect, useRef, useState } from "react";
import "./PlayGround.css";

const apiKey = "live_Zc0u1HQKTb2TeGQnRknHoSfSN0FrrbjowLg8ZbP2SOyA1T2onxMtzuBLHu8iOuxX";
const baseUrl = "https://api.thecatapi.com/v1/images/search";

function Card({url, index, onClick}) {
    return (
        <div className="card" onClick={onClick}>
            <div className="card-img">
                <img  src={url} alt="cat"></img>
            </div>
            <div className="card-number">Cat #{index}</div>
        </div>
    );
}

function PlayGround({currentScore, highestScore, setCurrentScore, setHighestScore, cardsNumber, clickedCards, setClickedCards}) {
    const [cardsData, setCardsData] = useState([]);
    const dialogRef = useRef(null);

    const numberOfCards = Number(cardsNumber);
    const url = `${baseUrl}?limit=${numberOfCards}`;

    const fetchData = useCallback(async () => {
        try {
            const response = await fetch(url, {headers: {
                'x-api-key': apiKey
            }});
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const dataJson = await response.json();
            setCardsData(dataJson);
        } catch (error) {
            console.error(error.message);
        }
    }, [url, numberOfCards]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    function shuffleCards(array) {
        const cardsArray = [...array];
        for (let i = cardsArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cardsArray[i], cardsArray[j]] = [cardsArray[j], cardsArray[i]];
        }
        return cardsArray;
    }

    function handleCardClick(cardId) {
        if (!clickedCards.has(cardId)) {
            const newScore = currentScore + 1;
            setCurrentScore(newScore);
            let newClicked = new Set(clickedCards);
            newClicked.add(cardId);
            setClickedCards(newClicked);
            if (newScore === numberOfCards) {
                setHighestScore(newScore);

                if (dialogRef.current) {
                    dialogRef.current.showModal();
                }
                return;
            }
        } else {
            if (currentScore > highestScore) {
                setHighestScore(currentScore);
            }
            setCurrentScore(0);
            setClickedCards(new Set());
        }

        setCardsData(shuffleCards(cardsData));
    }

    function closeDialog(dialog) {
        const handleTransition = () => {
            dialog.classList.remove('closing');
            dialog.close();
            dialog.removeEventListener("transitionend", handleTransition);
        };
        dialog.classList.add('closing');
        dialog.addEventListener('transitionend', handleTransition);
    }

    async function restartGame() {
        setCurrentScore(0);
        setHighestScore(0);
        setClickedCards(new Set());
        
        if (dialogRef.current) {
            closeDialog(dialogRef.current);
        }

        await fetchData();
    }

    return (
        <>
            <div className="playground">
                {cardsData.map((cardData, ind) => {
                    return <Card key={cardData.id} url={cardData.url} index={ind + 1} onClick={() => handleCardClick(cardData.id)}/>
                })}
            </div>

            <dialog ref={dialogRef}>
                <h2>🎉 You won! 🎉</h2>
                <button onClick={restartGame}>Restart the game?</button>
            </dialog>
        </>
    );
}

export default PlayGround;

