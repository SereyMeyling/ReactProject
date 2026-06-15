import React, { useEffect, useRef, useState } from "react";

export default function Otp() {
  const [inputs, setInputs] = useState(new Array(4).fill(""));
  const [inputArr, setInputArr] = useState(inputs);
  const [error, setError] = useState();
  const [msg, setMsg] = useState(false);

  const refs = [useRef(), useRef(), useRef(), useRef()];

  const handleInput = (event, index) => {
    const val = event.target.value;
    if (!Number(val)) return;

    const copyArray = [...inputArr];
    copyArray[index] = val;
    setInputArr(copyArray);
    if (index < inputArr.length - 1) {
      refs[index + 1].current.focus();
    }
  };
  const handlekey = (event, index) => {
    // 8 is keycode of enter
    if (event.KeyCode == 8) {
      const copyArray = [...inputArr];
      copyArray[index] = "";
      setInputArr(copyArray);
      if (index > 0) {
        refs[index - 1].current.focus();
      }
      if (index < inputArr.length - 1) {
        if (event.keycode == 39) {
          refs[index + 1].current.focus();
        }
      }
      if (index < 0) {
        if (event.keycode == 37) {
          refs[index - 1].current.focus();
        }
      }
    }
  };

  useEffect(() => {
    refs[0].current.focus();
  }, []);

  const handlePaste = (event) => {
    const data = event.clipboardData.getData("text");
    const dataArray = data.spilt("");
    setInputArr(dataArray);
    refs[inputArr.length - 1].current.focus();
  };

  const handleSubmit = () => {
    inputArr.map((curvalue, index) => {
      if (curvalue == "") {
        setMsg(false);
      } else {
        setMsg(true);
      }
    });
  };
  return (
    <div className="container">
      <h1>OTP Field</h1>
      <h5 className="msg">{msg ? "verified!" : "please fill all inputs"}</h5>
      {inputs.map((curValue, index) => {
        return (
          <input
            maxLength={1}
            ref={refs[index]}
            value={inputArr[index]}
            key={index}
            type="text"
            onPaste={handlePaste}
            onKeyDown={(event) => handlekey(event, index)}
            onChange={(event) => handleInput(event, index)}
          />
        );
      })}

      <br />
      <button onClick={handleSubmit}>Verify OTP</button>
    </div>
  );
}
