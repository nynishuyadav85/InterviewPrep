import { useState } from "react"
import "./PriceRange.css";

const PriceRange = () => {
    const [minValue, setMinValue] = useState(2000)
    const [maxValue, setMaxValue] = useState(8000)
    const leftPercentage = (minValue / 10000) * 100
    const widthPercentage = ((maxValue - minValue) / 10000) * 100

    const setMinValueHandler = (value) => {
        const v = parseInt(value)
        if (v > maxValue || v < 0 || Number.isNaN(v)) return
        setMinValue(v)
    }

    const setMaxValueHandler = (value) => {
        const v = parseInt(value)
        if (v < minValue || v > 10000 || Number.isNaN(v)) return
        setMaxValue(v)
    }

    return (
        <div>
            <h1>Price range</h1>

            <div>
                <label>Min. Price</label>
                <input type="number" value={minValue} min={0} onChange={(e) => setMinValueHandler(e.target.value)} />
                <label>Max. Price</label>
                <input type="number" value={maxValue} min={0} max={10000} onChange={(e) => setMaxValueHandler(e.target.value)} />
            </div>
            <div className="slider-container">
                <div className="slider-track" style={{
                    left: `${leftPercentage}%`,
                    width: `${widthPercentage}%`
                }}/>
                    <input
                        className="range-input"
                        type="range"
                        value={minValue}
                        min={0}
                        max={10000}
                        onChange={(e) => setMinValueHandler(e.target.value)}
                    />

                    <input
                        className="range-input"
                        type="range"
                        value={maxValue}
                        min={0}
                        max={10000}
                        onChange={(e) => setMaxValueHandler(e.target.value)}
                    />
            </div>

        </div>
    )
}

export default PriceRange