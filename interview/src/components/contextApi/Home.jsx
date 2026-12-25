
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Home() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div
            style={{
                background: theme === "dark" ? "#222" : "#fff",
                color: theme === "dark" ? "#fff" : "#222",
                padding: "30px"
            }}
        >
            <h1>Current Theme: {theme}</h1>

            <button onClick={toggleTheme}>
                Toggle Theme
            </button>
        </div>
    );
}

export default Home;
