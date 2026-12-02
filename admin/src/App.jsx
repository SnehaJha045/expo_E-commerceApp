import { useEffect } from "react";
import API_URL from "./services/api";

function App() {

    useEffect(() => {
        fetch(`${API_URL}/api/health`)
            .then(res => res.json())
            .then(data => console.log("Backend response:", data))
            .catch(error => console.error("Connection error:", error));
    }, []);

    return (
        <h1>Admin Dashboard</h1>
    );
}

export default App;