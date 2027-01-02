import { useState } from "react"

const StarRating = () => {

    const stars = ['★', '★', '★', '★', '★'];
    const [rating, setRating] = useState(0)
    const ratingHandler = (id) => {
        setRating(id)
    }
    function resetHandler() {
        setRating(0)
    }

    return (
        <div>
            <h1>Star Rating <span style={{ color: 'red' }}>by Nishu</span></h1>
            <div style={{ display: 'flex' }}>
                {stars.map((star, idx) => (
                    <button style={{
                        color: rating >= idx + 1 ? "#FFD700" : "#CCCCCC"
                    }} key={idx} onClick={() => ratingHandler(idx + 1)}>{star}</button>
                ))}
            </div>
            <p>Current raiting: {rating}</p>

            <button onClick={resetHandler}>Reset Rating</button>

        </div>
    )
}

export default StarRating