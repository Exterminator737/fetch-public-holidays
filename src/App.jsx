import { useEffect, useState } from "react";
import { getCountries } from "./Countries";
import { useQuery } from "@tanstack/react-query";

function App() {
  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = "";

  const countryQuery = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  // if countryQuery?.data.
  // console.log(countryQuery?.data[35].name[0].language == 'EN')

  useEffect(() => {
    countryQuery?.data?.map((item) => {
      setCountries((prevCountries) => [...prevCountries, item.name[0].text]);
    });
  }, [countryQuery?.data]);

  console.log(countries);

  return (
    <>
      <div className="w-[100vw] h-[100vh] py-10 flex flex-col items-center">
        <h1 className="text-4xl lg:text-6xl py-10">
          WORLD'S COUNTRIES' NATIONAL HOLIDAYS
        </h1>
        <p className="py-10">
          Please select the country to view its Public Holidays
        </p>

        <select
          name="pets"
          id="pet-select"
          className="rounded-lg border border-black px-2 py-2 font-bold cursor-pointer"
        >
          <option className="cursor-pointer" value="">
            Pick A Country:
          </option>
          {countries?.map((item, key) => (
            <option className="cursor-pointer" key={key}>
              {item}
            </option>
          ))}
        </select>

        <div>
          <p>Here's a list of {selected}'s Public Holidays:</p>
          
        </div>
      </div>
    </>
  );
}

export default App;
