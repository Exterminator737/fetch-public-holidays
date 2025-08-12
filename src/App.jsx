import { useEffect, useState } from "react";
import { getCountries } from "./Countries";
import { useQuery } from "@tanstack/react-query";

function App() {
  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = useState("");

  const countryQuery = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  // if countryQuery?.data.
  // console.log(countryQuery?.data[35].name[0].language == 'EN')

  useEffect(() => {
    countryQuery?.data?.forEach((item) => {
      setCountries((prevCountries) => [
        ...prevCountries,
        { id: item.isoCode, name: item.name[0].text },
      ]);
    });
  }, [countryQuery?.data]);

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
          value={selected}
          onChange= {(e) => setSelected(e.target.value)}
          className="rounded-lg border border-black px-2 py-2 font-bold cursor-pointer"
        >
          <option className="cursor-pointer" value="">
            Pick A Country:
          </option>
          {countries?.map((item, key) => (
            <option
              className="cursor-pointer"
  
              key={key}
              value={item.name}
            >
              {item.name}
            </option>
          ))}
        </select>

        <div className="w-[60vw] border-4 rounded-xl my-10 flex flex-col items-center">
          <p className=" w-full py-5 text-center">
            Here's a list of <span className="font-semibold text-lg">{selected}</span>'s Public Holidays:
          </p>
          <div className="w-full border-t-4">
            <table className="w-full">
              <tr className="w-full grid grid-cols-2 bg-amber-200 border-b-4">
                <th className="border-r-2">Name</th>
                <th className="border-l-2">Date</th>
              </tr>
              <tr className="w-full grid grid-cols-2  bg-amber-200">
                <td className="bg-blue-200 text-center border-r-2" >Anom</td>
                <td className="bg-purple-200 text-center border-l-2">19</td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
