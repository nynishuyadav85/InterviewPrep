import { useState } from 'react'
import { articles } from './articles'
const Paginated = () => {

    const [currentPage, setCurrentPage] = useState(1)
    const [articleList, setArticleList] = useState(articles);
    const [isChecked, setIsChecked] = useState(false);
    const ariticlesPerPage = 5
    const totalPage = Math.ceil(articles.length / ariticlesPerPage)
    const firstIndex = (currentPage - 1) * ariticlesPerPage
    const secondIndex = firstIndex + ariticlesPerPage
    const filteredList = isChecked ? articleList.filter((data) => data.isBookmarked === true) : articleList

    function nextPageHandler() {
        if (currentPage < totalPage)
            setCurrentPage((prev) => prev + 1)
    }

    function prevPageHandler() {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1)
        }
    }

    const toggleStar = (id) => {
        setArticleList((prev) => prev.map((data) => data.id === id ? { ...data, isBookmarked: !data.isBookmarked } : data))
    }

    function onlyBookmarked(e) {
        setIsChecked(e.target.checked);
    }

    return (
        <div>
            <div style={{ display: "flex" }}>
                <h1>Articles</h1>
                <input type='checkbox' checked={isChecked} onChange={onlyBookmarked} />
                <label>Show only Bookmarked</label>
            </div>
            {filteredList.slice(firstIndex, secondIndex).map((data) => {
                return (
                    <div>
                        <div style={{ border: "1px solid black" }}>
                            <h1>{data.title}</h1>
                            <p>{data.content}</p>
                            <button onClick={() => toggleStar(data.id)}>{data.isBookmarked ? "★" : "☆"}</button>
                        </div>

                    </div>
                )
            })}
            <div style={{ display: "flex", gap: "100px", margin: "12px" }}>
                <button onClick={prevPageHandler}>Prev</button>
                <p>Page {currentPage} of {totalPage}</p>
                <button onClick={nextPageHandler}>Next</button>
            </div>
        </div>
    )
}

export default Paginated

// "★" : "☆"