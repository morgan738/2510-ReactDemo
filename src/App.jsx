import { thingsList } from "./data";
import { useState } from "react";
import "./App.css";

function App() {
  //react only cares about state
  //const things = useState(thingsList);
  const [things, setThings] = useState(thingsList);
  const [selectedThingId, setSelectedThingId] = useState(null);

  const selectedThing = things.find((thing) => {
    return thing.id === selectedThingId;
  });

  const handleSelected = (id) => {
    if (!selectedThing) {
      setSelectedThingId(id);
    } else if (selectedThing.id === id) {
      setSelectedThingId(null);
    } else {
      setSelectedThingId(id);
    }
  };

  //console.log(things);
  //console.log(setThings);
  return (
    <div>
      <h1>Hello world</h1>
      <ul>
        {things.map((thing) => {
          return (
            <li
              key={thing.id}
              className={selectedThingId === thing.id ? "selected" : ""}
            >
              {thing.name}
              <button
                onClick={() => {
                  handleSelected(thing.id);
                }}
              >
                {selectedThingId === thing.id ? "Unselect" : "Select"}
              </button>
            </li>
          );
        })}
      </ul>
      <div>
        {selectedThing ? (
          <div>
            {selectedThing.id} - {selectedThing.name}
          </div>
        ) : (
          <div>Please select a thing to view it</div>
        )}
      </div>
    </div>
  );
}

export default App;
