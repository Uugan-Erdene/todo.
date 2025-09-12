"use client";
import "./index.css";
import { useState } from "react";
import ShortUniqueId from "short-unique-id";
export default function Home() {
  const [state, setState] = useState("All");
  const [todos, SetTodos] = useState([]);
  const uid = new ShortUniqueId();

  const [inputValue, setinputvalue] = useState("");
  const handleChangeAllButton = () => {
    setState("All");
  };
  const handleChangeActiveButton = () => {
    setState("Active");
  };
  const handleChangeCompButton = () => {
    setState("Complete");
  };
  const handleDeletebtn = (id) => {
    SetTodos(todos.filter((todos) => todos.id !== id));
  };
  const ClearCompleteAll = () => {
    SetTodos(todos.filter((todo) => todo.status !== "Complete"));
  };
  const handleInputvalue = (event) => {
    setinputvalue(event.target.value);
  };
  const handleaddbutton = () => {
    if (!inputValue.trim()) return;
    const uidWithTimestamp = uid.stamp(32);
    SetTodos([
      ...todos,
      { todo: inputValue, status: "Active", id: uidWithTimestamp },
    ]);
    setinputvalue("");
  };
  const handlechekbox = (id) => {
    const newTodo = todos.map((todo) =>
      todo.id == id
        ? { ...todo, status: todo.status == "Active" ? "Complete" : "Active" }
        : todo
    );
    SetTodos(newTodo);
  };

  const filteredTodo =
    state === "All" ? todos : todos.filter((todo) => todo.status == state);

  console.log(state);
  console.log(inputValue);
  console.log("todos", todos);

  return (
    <div className="container">
      <div className="lion">
        <div className="tiger">
          <div className="sheep">
            <h2 className="lamb">To-Do list</h2>
          </div>
          <div className="leopard">
            <input
              className="goat"
              placeholder="add a new task..."
              onChange={handleInputvalue}
              value={inputValue}
            ></input>
            <button onClick={handleaddbutton} className="add">
              add
            </button>
          </div>
          <div className="camel">
            <button
              style={{ backgroundColor: state === "ALL" ? "blue" : "#f5f5f5" }}
              onClick={handleChangeAllButton}
              className="btn1"
            >
              ALL
            </button>
            <button
              style={{ backgroundColor: state === "Active" ? "blue" : "white" }}
              onClick={handleChangeActiveButton}
              className="btn2"
            >
              Active
            </button>
            <button
              style={{
                backgroundColor: state === "Complete" ? "blue" : "white",
              }}
              onClick={handleChangeCompButton}
              className="btn3"
            >
              Complete
            </button>
          </div>
          <div className="cow">
            {todos.length === 0 && (
              <button className="colt"> No tasks yet. Add one above!</button>
            )}
            {filteredTodo.map((todo) => {
              return (
                <div className="bembi" key={todo.id}>
                  <div className="deep">
                    <input
                      type="checkbox"
                      checked={todo.status == "Complete" ? true : false}
                      onChange={() => handlechekbox(todo.id)}
                      className="input"
                    />
                    {todo.todo}
                  </div>
                  <button
                    onClick={() => handleDeletebtn(todo.id)}
                    className="calf"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
          {todos.length !== 0 && (
            <div className="undifined">
              <span className="count">
                {todos.filter((todo) => todo.status === "Complete").length} of{" "}
                {todos.length} task completed
              </span>
              <button className="mount" onClick={ClearCompleteAll}>
                Clear completed
              </button>
            </div>
          )}{" "}
        </div>
        <div className="thorn">
          <p className="shill">Powered by</p>
          <p className="shill2">Pinecone academy</p>
        </div>
      </div>
    </div>
  );
}
