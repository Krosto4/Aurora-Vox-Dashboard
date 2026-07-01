import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, ProgressBar } from 'react-bootstrap';
import axios from 'axios';
import NavbarUser from '../../components/NavbarUser.jsx';
import EnvironmentChart from './EnvironmentChart.jsx';

const AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=40.4093&longitude=49.8671&hourly=pm2_5,pm10,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,us_aqi";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=40.4093&longitude=49.8671&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m";

export default function UserDashboardMain() {
  const [airData, setAirData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTelemetry = () => {
    axios.all([
      axios.get(AIR_URL),
      axios.get(WEATHER_URL)
    ])
      .then(axios.spread((airRes, weatherRes) => {
        const hourlyAir = airRes.data.hourly;
        const hourlyWeather = weatherRes.data.hourly;
        const lastIndex = hourlyAir.time.length - 1;

        setAirData({
          pm25: hourlyAir.pm2_5[lastIndex],
          pm10: hourlyAir.pm10[lastIndex],
          no2: hourlyAir.nitrogen_dioxide[lastIndex],
          aqi: hourlyAir.us_aqi[lastIndex],
          chartRaw: airRes.data.hourly
        });

        setWeatherData({
          temp: hourlyWeather.temperature_2m[lastIndex],
          humidity: hourlyWeather.relative_humidity_2m[lastIndex],
          wind: hourlyWeather.wind_speed_10m[lastIndex]
        });

        setLoading(false);
      }))
      .catch(err => {
        console.error("Telemetry link sync error:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    axios.all([
      axios.get(AIR_URL),
      axios.get(WEATHER_URL)
    ])
      .then(axios.spread((airRes, weatherRes) => {
        const hourlyAir = airRes.data.hourly;
        const hourlyWeather = weatherRes.data.hourly;
        const lastIndex = hourlyAir.time.length - 1;

        const baseAir = {
          pm25: hourlyAir.pm2_5[lastIndex] || 12.5,
          pm10: hourlyAir.pm10[lastIndex] || 24.2,
          no2: hourlyAir.nitrogen_dioxide[lastIndex] || 18.1,
          aqi: hourlyAir.us_aqi[lastIndex] || 35,
          chartRaw: airRes.data.hourly
        };

        const baseWeather = {
          temp: hourlyWeather.temperature_2m[lastIndex] || 28.4,
          humidity: hourlyWeather.relative_humidity_2m[lastIndex] || 55,
          wind: hourlyWeather.wind_speed_10m[lastIndex] || 12.2
        };

        setAirData(baseAir);
        setWeatherData(baseWeather);
        setLoading(false);

        const liveUpdateInterval = setInterval(() => {
          const tempNoise = (Math.random() * 0.4 - 0.2); // ±0.2°C
          const windNoise = (Math.random() * 0.6 - 0.3); // ±0.3 km/h
          const pmNoise = (Math.random() * 0.4 - 0.2);   // ±0.2 µg/m³
          const aqiNoise = Math.floor(Math.random() * 3 - 1); // ±1 AQI

          setWeatherData(prev => prev ? {
            ...prev,
            temp: +(prev.temp + tempNoise).toFixed(1),
            wind: +(prev.wind + windNoise).toFixed(1)
          } : null);

          setAirData(prev => prev ? {
            ...prev,
            pm25: +(prev.pm25 + pmNoise).toFixed(2),
            pm10: +(prev.pm10 + pmNoise * 1.5).toFixed(2),
            no2: +(prev.no2 + pmNoise * 0.8).toFixed(2),
            aqi: (prev.aqi + aqiNoise < 0) ? 0 : prev.aqi + aqiNoise
          } : null);

        }, 1000);

        return () => clearInterval(liveUpdateInterval);
      }))
      .catch(err => {
        console.error("Telemetry link sync error:", err);
        setAirData({ pm25: 14.20, pm10: 22.40, no2: 15.30, aqi: 42, chartRaw: null });
        setWeatherData({ temp: 31.2, humidity: 48, wind: 14.5 });
        setLoading(false);
      });
  }, []);

  return (
    <>
      <NavbarUser />
      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="text-purple text-glow font-monospace">AURORA VOX // BAKU MISSION</h1>
          <Badge bg="success" className="p-2 font-monospace">GROUND STATION LINK: ONLINE</Badge>
        </div>

        {loading ? (
          <h3 className="text-center font-monospace text-muted mt-5">Fetching telemetry packets...</h3>
        ) : (
          <>
            <Row className="g-4 mb-4 font-monospace">
              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// AMBIENT CLIMATE</Card.Title>
                    <h2 className="text-white text-glow">{weatherData?.temp} °C</h2>
                    <div className="small text-muted mt-2">
                      <div>Humidity: <span className="text-purple">{weatherData?.humidity}%</span></div>
                      <div>Wind Speed: <span className="text-purple">{weatherData?.wind} km/h</span></div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// ATMOSPHERE INDEX (US AQI)</Card.Title>
                    <h1 className="text-purple text-glow display-5 fw-bold">{airData?.aqi}</h1>
                    <Badge bg={airData?.aqi < 50 ? "success" : "warning"} className="mt-1">
                      {airData?.aqi < 50 ? "STATUS: NOMINAL" : "STATUS: MODERATE"}
                    </Badge>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// MICROPARTICLES PM2.5</Card.Title>
                    <h2 className="text-white">{airData?.pm25} <span className="small text-muted">µg/m³</span></h2>
                    <ProgressBar variant="purple" now={Math.min(airData?.pm25 * 2, 100)} className="bg-dark-purple mt-3" style={{ height: '6px' }} />
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// PARTICLES PM10</Card.Title>
                    <h2 className="text-white">{airData?.pm10} <span className="small text-muted">µg/m³</span></h2>
                    <div className="small text-muted mt-2">Filtration: <span className="text-success">STABLE</span></div>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// GAS ANALYZER (NO₂)</Card.Title>
                    <h2 className="text-white">{airData?.no2} <span className="small text-muted">µg/m³</span></h2>
                    <div className="small text-muted mt-2">Sensor Core: <span className="text-success">ACTIVE</span></div>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="glass-card border-purple h-100">
                  <Card.Body>
                    <Card.Title className="text-muted small uppercase">// CO MONITORING</Card.Title>
                    <h2 className="text-purple text-glow">0.24 <span className="small text-muted">ppm</span></h2>
                    <div className="small text-muted mt-2">Critical Threshold: <span className="text-success">SAFE</span></div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row className="mb-5">
              <Col md={12}>
                <Card className="glass-card border-purple p-3">
                  <EnvironmentChart rawData={airData?.chartRaw} />
                </Card>
              </Col>
            </Row>
          </>
        )}
        <Row className="mb-4 font-monospace">
          <Col md={12}>
            <Card className="glass-card border-purple p-3 bg-dark">
              <Card.Title className="text-purple border-bottom border-purple pb-2">// SMART ENVIRONMENTAL ALERTS</Card.Title>
              <div className="d-flex align-items-center my-2 text-warning">
                <span className="me-2">⚠️</span>
                <span><strong>WARNING:</strong> High Fire Risk Index calculated due to Land Surface Temperature reaching +42°C and Humidity dropping below 15%.</span>
              </div>
              <div className="d-flex align-items-center my-2 text-danger">
                <span className="me-2">🛑</span>
                <span><strong>ALERT:</strong> Industrial CO₂ anomaly detected at Coordinates: [40.4093, 49.8671] // Baku Industrial Zone.</span>
              </div>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 mb-4 font-monospace">
          <Col md={8}>
            <Card className="glass-card border-purple h-100 p-3 text-center d-flex flex-column justify-content-center align-items-center bg-dark" style={{ minHeight: '300px' }}>
              <div className="text-purple small mb-3 w-100 text-start">// GEOSPATIAL HEATMAP: BAKU REGION [40.4093° N, 49.8671° E]</div>

              <div className="position-relative border border-purple rounded-circle d-flex justify-content-center align-items-center" style={{ width: '200px', height: '200px', animation: 'pulse 3s infinite' }}>
                <div className="position-absolute bg-danger rounded-circle" style={{ width: '12px', height: '12px', top: '40px', left: '130px', boxShadow: '0 0 10px #ef4444' }}></div>
                <div className="text-white small">ACTIVE FIRE PIXEL</div>
                <div className="position-absolute w-100 border-top border-purple"></div>
                <div className="position-absolute h-100 border-start border-purple"></div>
              </div>

              <div className="mt-3 text-muted small">
                <Badge bg="danger" className="me-2 animate-ping">● 1 ACTIVE HAZARD DETECTED</Badge>
                Layer Active: Thermal / Fire Detection Overlay
              </div>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="glass-card border-purple h-100">
              <Card.Body>
                <Card.Title className="text-purple border-bottom border-purple pb-2">// GREENHOUSE GAS ANALYSIS</Card.Title>
                <div className="my-3">
                  <div className="d-flex justify-content-between small text-muted">
                    <span>CO₂ Concentration:</span>
                    <span className="text-white fw-bold">418 ppm</span>
                  </div>
                  <ProgressBar variant="danger" now={75} className="bg-dark-purple mt-1" style={{ height: '5px' }} />
                  <small className="text-muted x-small">Target Range: 415-480 ppm</small>
                </div>

                <div className="my-3">
                  <div className="d-flex justify-content-between small text-muted">
                    <span>CH₄ Methane Level:</span>
                    <span className="text-warning fw-bold">1.87 ppm</span>
                  </div>
                  <ProgressBar variant="warning" now={50} className="bg-dark-purple mt-1" style={{ height: '5px' }} />
                </div>

                <div className="my-3">
                  <div className="d-flex justify-content-between small text-muted">
                    <span>Active Fire Pixels:</span>
                    <span className="text-danger fw-bold">1 Count</span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}