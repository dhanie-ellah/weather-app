import { useNavigate } from "react-router-dom"
import Header from "./components/Header"

const APIError = () => {
  const navigate = useNavigate()
  return (
    <div >
      <Header/>
      <div className="flex flex-col items-center min-h-screen bg-Neutral_1 pt-10">
        <h1 className="text-4xl font-bold text-Neutral_5">Something went wrong</h1>
      <p className=" text-Neutral_5 mt-2">We couldn't connect to the server (API error). Please try again in a short while.</p>
      <button onClick={()=> navigate(0)}>Retry</button>
      </div>
    </div>
  )
}

export default APIError