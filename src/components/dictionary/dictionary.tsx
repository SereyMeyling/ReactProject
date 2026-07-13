import React, { useState } from "react";

type DictionaryEntry = {
  word: string;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{
      definition?: string;
      example?: string;
    }>;
    synonyms?: string[];
  }>;
  sourceUrls?: string[];
};

export default function Dictionary() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState<DictionaryEntry | null>(null);
  const [error, setError] = useState("");

  const handleinput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const result = async () => {
    if (!search.trim()) {
      setError("Please enter a word to search.");
      setData(null);
      return;
    }

    try {
      setError("");
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(search.trim())}`,
      );

      if (!response.ok) {
        throw new Error("Word not found");
      }

      const jsonData = (await response.json()) as DictionaryEntry[];
      setData(jsonData[0] ?? null);
    } catch {
      setData(null);
      setError(
        "Failed to fetch dictionary data. Check internet connection and try again.",
      );
    }
  };

  const meaning = data?.meanings?.[0];
  const firstDefinition = meaning?.definitions?.[0];

  return (
    <div className="header">
      <h1>Dictionary</h1>
      <div className="container">
        <div className="searchBar">
          <input type="text" placeholder="Search..." onChange={handleinput} />
          <button onClick={result}>Search</button>
        </div>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="datas">
        {data ? (
          <div className="datas">
            <h2>Word : {data.word}</h2>
            <p>Part of speech : {meaning?.partOfSpeech || "N/A"} </p>
            <p>Definition : {firstDefinition?.definition || "N/A"} </p>
            <p>Synonyms : {meaning?.synonyms?.join(", ") || "N/A"} </p>
            <p>Example : {firstDefinition?.example || "N/A"} </p>
            <button 
              disabled={!data.sourceUrls?.[0]}
              onClick={() => window.open(data.sourceUrls?.[0], "_blank")}
            >
              Read More
            </button>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
