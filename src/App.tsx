import UserInput from "./components/UserInput";
import UserOutput from "./components/UserOutput";

export default function App() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex-1">

        <h2 className="p-4 text-center text-lg font-semibold">These are 2 completely different separate components, yet they still share the same value without useState because of Redux.</h2>
        <div className="flex w-full h-full">
          <UserInput/>
          <UserOutput/>
        </div>

      </div>
    </div>
  )
}