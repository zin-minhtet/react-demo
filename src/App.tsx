import { Button } from "./components/ui/button";

export default function App() {
  return (
    <div>
      <h1 className="font-extrabold text-5xl text-center underline">
        Hello, World!
      </h1>
      <div className="flex justify-center mt-4">
        <button className="bg-slate-800 text-teal-200 font-semibold py-2 px-4 rounded-full">
          Click Me
        </button>
        <Button variant="outline" className="ml-4">Click Me with UI Button</Button>
      </div>
    </div>
  );
}
