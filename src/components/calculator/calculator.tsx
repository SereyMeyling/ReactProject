import React, { useState } from "react";

export default function Calculator() {
  const [data, setData] = useState("");
  const getValue = (event) => {
    setData(data.concat(event.target.value));
  };
  const calculation = () => {
    setData(eval(data).toString());
  };
  const back = () => {
    setData(data.slice(0, -1));
  };
  const clear = () => {
    setData("");
  };
  return (
    <div className="container">
      <div>
        <input placeholder="0" value={data} />
      </div>

      <button onClick={getValue} value="(">
        (
      </button>
      <button onClick={getValue} value=")">
        )
      </button>
      <button onClick={getValue} value="%">
        %
      </button>
      <button onClick={clear} value="AC">
        AC
      </button>

      <button onClick={getValue} value="7">
        7
      </button>
      <button onClick={getValue} value="8">
        8
      </button>
      <button onClick={getValue} value="9">
        9
      </button>
      <button onClick={getValue} value="*">
        *
      </button>

      <button onClick={getValue} value="4">
        3
      </button>
      <button onClick={getValue} value="6">
        6
      </button>
      <button onClick={getValue} value="7">
        7
      </button>
      <button onClick={getValue} value="-">
        -
      </button>

      <button onClick={getValue} value="1">
        1
      </button>
      <button onClick={getValue} value="2">
        2
      </button>
      <button onClick={getValue} value="3">
        3
      </button>
      <button onClick={getValue} value="+">
        +
      </button>

      <button onClick={getValue} value="0">
        0
      </button>
      <button onClick={back} value="Back">
        BACK
      </button>
      <button onClick={calculation} value="=" className="equal">
        =
      </button>
      <button onClick={getValue} value="/">
        /
      </button>
    </div>
  );
}
