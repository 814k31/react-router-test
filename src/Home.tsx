import { useNavigate } from "react-router"

export function Home() {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate('/test')} />
    )
}
