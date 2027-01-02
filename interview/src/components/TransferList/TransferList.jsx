import { useState } from "react";

const TransferList = () => {
    const items = ["Item A", "Item B", "Item C"];
    const [avaliable, setAvaliable] = useState(items)
    const [checkedItem, setCheckedItem] = useState([])
    const [selected, setSelected] = useState([])
    const checkedHandler = (id) => {
        setCheckedItem((prev) => {
            if (prev.includes(id)) {
                return prev.filter((items) => items !== id)
            } else {
                return [...prev, id]
            }
        })
    }

    function rightHandler() {
        const itemsToMove = avaliable.filter((item) =>
            checkedItem.includes(item)
        );

        setSelected((prev) => [...prev, ...itemsToMove]);

        setAvaliable((prev) =>
            prev.filter((item) => !itemsToMove.includes(item))
        );

        setCheckedItem((prev) =>
            prev.filter((item) => !itemsToMove.includes(item))
        );
    }

    function leftHandler() {
        const itemsToMove = selected.filter((item) =>
            checkedItem.includes(item)
        );

        setAvaliable((prev) => [...prev, ...itemsToMove]);

        setSelected((prev) =>
            prev.filter((item) => !itemsToMove.includes(item))
        );

        setCheckedItem((prev) =>
            prev.filter((item) => !itemsToMove.includes(item))
        );
    }

    return (
        <div>
            <div style={{ display: "flex" }}>
                <div>
                    <h4>Avaliable</h4>
                    {avaliable.map((item) => (
                        <div key={item} style={{ display: "flex" }}>
                            <input type="checkbox" checked={checkedItem.includes(item)} onChange={() => checkedHandler(item)} />
                            <label>{item}</label>
                        </div>
                    ))}
                </div>
                <div>
                    <button onClick={rightHandler}>→</button>
                    <button onClick={leftHandler}>←</button>
                </div>
                <div>
                    <h4>Selected</h4>
                    {selected.map((item) => (
                        <div key={item} style={{ display: "flex" }}>
                            <input
                                type="checkbox"
                                checked={checkedItem.includes(item)}
                                onChange={() => checkedHandler(item)}
                            />
                            <label>{item}</label>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
}
export default TransferList