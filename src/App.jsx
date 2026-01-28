import { useState } from "react";
import "./App.css";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = () => {
    const addnewTask = [...task];
    addnewTask.push({ title, details });
    setTask(addnewTask);
    setTitle("")
    setDetails("")
  };
  return (
    <div className="container">
      <div className="leftContent">
        <h1 className="heading-notes">Add Notes</h1>
        <input
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
          className="title"
          type="text"
          placeholder="Enter Notes Heading"
        />
        <textarea
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          value={details}
          rows={5}
          className="details"
          placeholder="Write Details Here"
        ></textarea>
        <button
          onClick={() => {
            submitHandler();
          }}
          className="addBtn"
        >
          Add Note
        </button>
      </div>

      <div className="rightContent">
        <h1 className="heading-notes">Recent Notes</h1>
        <div className="cards">
          {task.map((elem, idx) => {
            return <div key={idx} className="card">
              <h1 className="heading">{elem.title}</h1>
              <p className="para">{elem.details}</p>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
