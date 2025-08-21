import { CheckSquareIcon, SquareIcon, Trash2Icon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "./components/ui/button";

type TodoItem = {
  id: number;
  name: string;
  done?: boolean;
};

export default function App() {
  const [data, setData] = useState<TodoItem[]>([
    // { id: 1, name: "Learn React", done: true },
    // { id: 2, name: "Build a Todo App", done: false },
    // { id: 3, name: "Deploy the App", done: false },
    // { id: 4, name: "Share with Friends", done: true },
  ]);

  useEffect(() => {
    const todoData = localStorage.getItem("todoData");
    setData(JSON.parse(todoData || "[]"));
  }, []);

  useEffect(() => {
    if (data.length) {
      localStorage.setItem("todoData", JSON.stringify(data));
    }
  }, [data]);

  const inputRef = useRef<HTMLInputElement>(null);

  const addItem = (name: string) => {
    if (!name.trim()) return;
    const newItem: TodoItem = {
      id: Date.now(),
      name,
      done: false,
    };

    setData(prevData => [...prevData, newItem]);
    // localStorage.setItem("todoData", JSON.stringify([...data, newItem]));
  };

  const toggleDoneStatus = (id: number) => {
    setData(prevData =>
      prevData.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
    // localStorage.setItem(
    //   "todoData",
    //   JSON.stringify(
    //     data.map(item => (item.id === id ? { ...item, done: !item.done } : item))
    //   )
    // );
  };

  const deleteItem = (id: number) => {
    setData(prevData => prevData.filter(item => item.id !== id));
    // localStorage.setItem(
    //   "todoData",
    //   JSON.stringify(data.filter(item => item.id !== id))
    // );
  };

  return (
    <div>
      <h1 className="text-center text-2xl font-bold my-2">Todo List</h1>

      <form
        className="flex justify-center my-4"
        onSubmit={e => {
          e.preventDefault();
          if (inputRef.current) {
            addItem(inputRef.current.value);
            inputRef.current.value = ""; // Clear input after adding
          }
          inputRef.current?.focus(); // Refocus input after adding
        }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Add new todo..."
          className="border border-gray-300 rounded px-4 py-2"
        />
        <Button>Add</Button>
      </form>

      <div className="w-xl px-4 mx-auto">
        <TodoList
          data={data}
          toggleDoneStatus={toggleDoneStatus}
          deleteItem={deleteItem}
        />

        {data.some(item => item.done) && <h2 className="mt-8 mb-4 text-lg">Completed</h2>}

        <DoneList
          data={data}
          toggleDoneStatus={toggleDoneStatus}
          deleteItem={deleteItem}
        />
      </div>
    </div>
  );
}

type ListProps = {
  data: TodoItem[];
  toggleDoneStatus: (id: number) => void;
  deleteItem: (id: number) => void;
};

const DoneList: React.FC<ListProps> = ({
  data,
  toggleDoneStatus,
  deleteItem,
}) => {
  return (
    <ul>
      {data
        .filter(item => item.done)
        .map(item => (
          <li
            key={item.id}
            className="border-b border-gray-300 py-2 flex justify-between text-gray-500"
          >
            <button onClick={() => toggleDoneStatus(item.id)}>
              <CheckSquareIcon />
            </button>

            <span>{item.name}</span>

            <button onClick={() => deleteItem(item.id)}>
              <Trash2Icon className="text-red-500" />
            </button>
          </li>
        ))}
    </ul>
  );
};

const TodoList: React.FC<ListProps> = ({
  data,
  toggleDoneStatus,
  deleteItem,
}) => {
  return (
    <ul>
      {data
        .filter(item => !item.done)
        .map(item => (
          <li
            key={item.id}
            className="border-b border-gray-300 py-2 flex justify-between"
          >
            <button onClick={() => toggleDoneStatus(item.id)}>
              <SquareIcon />
            </button>

            <span>{item.name}</span>

            <button onClick={() => deleteItem(item.id)}>
              <Trash2Icon className="text-red-500" />
            </button>
          </li>
        ))}
    </ul>
  );
};
