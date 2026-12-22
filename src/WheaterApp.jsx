import { useState } from "react";
export const WheaterApp = () => {
  //https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}
  const urlBase = `https://api.weatherapi.com/v1/current.json?`;
  const API_KEY = "96d6e76e02fd4d6c902190931262212";

  const [ciudad, setCiudad] = useState("");

  const [dataClima, setDataClima] = useState(null);

  const handleCambioCiudad = (e) => {
    setCiudad(e.target.value);
  };

  const handleSummit = (e) => {
    e.preventDefault();
    if (ciudad.length > 0) fetchClima();
  };

  const fetchClima = async () => {
    try {
      const response = await fetch(`${urlBase}key=${API_KEY}&q=${ciudad}`);
      const data = await response.json();
      setDataClima(data);
      console.log(data);
    } catch (error) {
      console.error("Ocurrio el siguiente error: " + error);
    }
  };

  return (
    <div className="container">
      <h1>Aplicacion del Clima</h1>
      <form onSubmit={handleSummit}>
        <input type="text" value={ciudad} onChange={handleCambioCiudad} />
        <button type="submit">Buscar</button>
      </form>
      {dataClima && (
        <div>
          <h2>{dataClima.location.name}</h2>
          <p>Temperatura: {dataClima.current.temp_c}°C</p>
          <p>Condicion: {dataClima.current.condition.text}</p>
          <img src={dataClima.current.condition.icon}></img>
        </div>
      )}
    </div>
  );
};
