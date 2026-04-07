import UserInput from "./components/UserInput";
import UserOutput from "./components/UserOutput";

export default function App() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <UserInput/>
      <UserOutput/>
    </div>
  )
}