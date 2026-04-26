import { use, useCallback, useEffect, useState } from "react";
import Container from "../components/Container";

export default function Home() {
  const [password, setPassword] = useState("");
  const [lenght, setLenght] = useState(8);
  const [charactersAllow, setCharactersAllow] = useState(false);
  const [numbersAllow, setNumbersAllow] = useState(false);

  // business logic
  const copyPasswd = async () => {
    try {
      await navigator.clipboard.writeText(password);
      alert("copied");
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const generatePasswd = useCallback(() => {
    let passwd = "";
    let str = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz";

    let char = "*&^%$#@";
    if (charactersAllow) str += char;
    if (numbersAllow) str += "09123456789";

    for (let i = 1; i <= lenght; i++) {
      let random = Math.floor(Math.random() * str.length + 1);
      let randomchar = str[random];

      passwd += randomchar;
    }
    setPassword(passwd);
    console.log(passwd);
  });
  useEffect(
    () => {
      generatePasswd();
    },
    [lenght, numbersAllow, charactersAllow],
    generatePasswd,
  );

  // --------------------------------------------------
  return (
    <Container>
      <h1 className="text-3xl font-bold">password generator 🚀</h1>

      <div>
        {/* password field */}
        <div className="">
          <input
            className="w-full mt-6 
           border border-gray-300 rounded-md py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Generated Password"
            value={password}
          />

          {/* copy btn */}

          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition w-20"
            onClick={copyPasswd}
          >
            copy
          </button>
        </div>

        {/* set lenght */}
        <div className="flex  border-red-900 items-center">
          <input
            className=" max-w-36
           border-2 border-red-900 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="range"
            min={3}
            max={16}
            value={lenght}
            onChange={(e) => {
              setLenght(e.target.value);
            }}
          />
          <br />
          <br />
          <label>lenght:{lenght}</label>
        </div>
        {/* numbers  and chatracters allow  */}
        <div className="flex items-center gap-4">
          <input
            type="checkbox"
            id="number "
            checked={numbersAllow}
            onChange={(e) => {
              setNumbersAllow(e.target.checked);
            }}
          />
          <label htmlFor="number">Numbers </label>

          <input
            type="checkbox"
            placeholder="Number of Characters"
            id="characters"
            checked={charactersAllow}
            onChange={(e) => {
              setCharactersAllow(e.target.checked);
            }}
          />
          <label htmlFor="characters">characters </label>
        </div>

        <div></div>
      </div>
    </Container>
  );
}
