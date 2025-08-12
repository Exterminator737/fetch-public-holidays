import React from "react";

export const getCountries = async () => {
  const url = "https://openholidaysapi.org/countries";
  const res = await fetch(url);
  return await res.json();
};
