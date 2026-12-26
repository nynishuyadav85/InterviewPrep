import { useState } from "react"

const Carousel = ({ images }) => {
    const [imgIndex, setImgIndex] = useState(0)
    function changeImage(direction) {
        if (direction === "Next") {
            setImgIndex((prev) => prev === images.length - 1 ? 0 : prev + 1)
        } else {

            setImgIndex((prev) => prev === 0 ? images.length - 1 : prev - 1)
        }
    }

    const paginationHandler = (idx) => {
        setImgIndex(idx)
    }

    return (
        <div style={{
            maxWidth: "600px",
            maxHeight: "400px",
            width: "100%",
            margin: "auto",
            position: "relative",
            background: "black"
        }}>
            <img style={{ width: "100%", height: "100%", objectFit: "cover" }} alt={images[imgIndex].alt} src={images[imgIndex].src}></img>
            {images.map((img, idx) => (
                <ul>
                    <li onClick={() => paginationHandler(idx)}>{img.alt}</li>
                </ul>
            ))}
            <button onClick={() => changeImage("Previous")}>Previous</button>
            <button onClick={() => changeImage("Next")}>Next</button>
        </div>
    )
}

export default Carousel