import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, ProgressBar, Table } from 'react-bootstrap';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import NavbarUser from '../../components/NavbarUser.jsx';

const powerHistory = [
  { time: '08:00', solar: 4.2, draw: 1.8 },
  { time: '09:00', solar: 5.1, draw: 1.9 },
  { time: '10:00', solar: 5.5, draw: 3.5 }, 
  { time: '11:00', solar: 4.8, draw: 2.1 },
  { time: '12:00', solar: 0.0, draw: 1.5 }, 
  { time: '13:00', solar: 0.0, draw: 1.4 },
  { time: '14:00', solar: 3.9, draw: 2.2 },
];

export default function EngineerDashboardMain() {
  const [obc] = useState({
    obcModel: "Aerospace Cortex-M7",
    obcClockSpeed: 520, // MHz
    cpuTemperature: 42.5, // °C
    ramUtilization: 68, // %
    flashStorageUsed: 14.2, // GB
  });

  const [eps] = useState({
    batteryVoltage: 26.4, // V
    batteryTemperature: 18.5, // °C
    solarPanelCurrent: 4.8, // A
    systemCurrentDraw: 2.1, // A
  });

  const [comms] = useState({
    signalStrengthRSSI: -84, // dBm
    downlinkDataRate: 12.4, // Mbps
    packetLossRate: 0.4, // %
  });

  const [payload] = useState({
    spectrometerStatus: "Operational",
    irCameraStatus: "Operational"
  });

  return (
    <>
      <NavbarUser />
      <Container className="mt-4 font-monospace mb-5">
        
        <Row className="mb-4 align-items-center g-4">
          <Col md={8}>
            <h1 className="text-cyan text-glow mb-1">AURORA VOX // CORE ENGINEERING PANEL</h1>
            <p className="text-muted small">SUBSYSTEM STATUS VERIFICATION MATRIX // TELEMETRY SECURE LINK</p>
          </Col>
          <Col md={4} className="d-flex justify-content-md-end">
            <Card className="glass-card border-cyan text-center p-2" style={{ minWidth: '220px' }}>
              <Card.Body>
                <div className="text-muted small mb-1">SATELLITE HEALTH</div>
                <h2 className="text-cyan text-glow display-6 fw-bold mb-0">98.4%</h2>
                <Badge bg="success" className="mt-2">SYS_STATUS: NOMINAL</Badge>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 mb-4">
          
          <Col md={6}>
            <Card className="glass-card border-cyan h-100">
              <Card.Body>
                <Card.Title className="text-cyan border-bottom border-cyan pb-2">// ON-BOARD COMPUTER (OBC)</Card.Title>
                <div className="d-flex justify-content-between my-2">
                  <span className="text-muted">Architecture:</span>
                  <Badge bg="secondary">{obc.obcModel}</Badge>
                </div>
                <div className="d-flex justify-content-between my-2">
                  <span className="text-muted">Clock Speed:</span>
                  <span className="text-white">{obc.obcClockSpeed} MHz</span>
                </div>
                
                <div className="mt-3">
                  <div className="d-flex justify-content-between small">
                    <span className="text-muted">CPU Temperature:</span>
                    <span className={obc.cpuTemperature > 60 ? "text-danger" : "text-warning"}>{obc.cpuTemperature} °C</span>
                  </div>
                  <ProgressBar variant={obc.cpuTemperature > 55 ? "danger" : "success"} now={(obc.cpuTemperature / 80) * 100} className="bg-dark-purple mt-1" style={{height: '6px'}} />
                </div>

                <div className="mt-3">
                  <div className="d-flex justify-content-between small">
                    <span className="text-muted">RAM Utilization:</span>
                    <span className="text-cyan">{obc.ramUtilization}%</span>
                  </div>
                  <ProgressBar variant="info" now={obc.ramUtilization} className="bg-dark-purple mt-1" style={{height: '6px'}} />
                </div>

                <div className="mt-3">
                  <div className="d-flex justify-content-between small">
                    <span className="text-muted">Flash Storage Used:</span>
                    <span className="text-white">{obc.flashStorageUsed} GB / 32.0 GB</span>
                  </div>
                  <ProgressBar variant="warning" now={(obc.flashStorageUsed / 32) * 100} className="bg-dark-purple mt-1" style={{height: '6px'}} />
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="glass-card border-cyan h-100">
              <Card.Body>
                <Card.Title className="text-cyan border-bottom border-cyan pb-2">// ELECTRICAL POWER SYSTEM (EPS)</Card.Title>
                <Row className="mt-3 text-center">
                  <Col xs={6} className="border-end border-secondary">
                    <div className="text-muted small">BUS VOLTAGE</div>
                    <h3 className="text-white mt-1">{eps.batteryVoltage} V</h3>
                    <span className="text-muted x-small">[Nominal: 24V-28V]</span>
                  </Col>
                  <Col xs={6}>
                    <div className="text-muted small">BATTERY TEMP</div>
                    <h3 className="text-white mt-1">{eps.batteryTemperature} °C</h3>
                    <Badge bg="success">THERMAL OK</Badge>
                  </Col>
                </Row>
                
                <div className="mt-4" style={{ width: '100%', height: '130px' }}>
                  <span className="text-muted small">// Real-time Current Balance (A)</span>
                  <ResponsiveContainer>
                    <AreaChart data={powerHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="time" hide />
                      <YAxis stroke="#6b7280" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#06b6d4' }} />
                      <Area type="monotone" dataKey="solar" name="Solar Array" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
                      <Area type="monotone" dataKey="draw" name="Sys Draw" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 mb-4">
          <Col md={6}>
            <Card className="glass-card border-cyan h-100">
              <Card.Body>
                <Card.Title className="text-cyan border-bottom border-cyan pb-2">// COMMUNICATIONS (COMMS)</Card.Title>
                <div className="d-flex justify-content-between my-3">
                  <span className="text-muted">Signal Strength (RSSI):</span>
                  <span className="text-white fw-bold">
                    {comms.signalStrengthRSSI} dBm 
                    <Badge bg="info" className="ms-2">📶 EXCELLENT</Badge>
                  </span>
                </div>
                <div className="d-flex justify-content-between my-3">
                  <span className="text-muted">Downlink Data Rate:</span>
                  <span className="text-cyan fw-bold">{comms.downlinkDataRate} Mbps</span>
                </div>
                <div className="d-flex justify-content-between my-3">
                  <span className="text-muted">Packet Loss Rate:</span>
                  <span className={comms.packetLossRate > 1 ? "text-danger" : "text-success"}>
                    {comms.packetLossRate}%
                  </span>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="glass-card border-cyan h-100">
              <Card.Body>
                <Card.Title className="text-cyan border-bottom border-cyan pb-2">// PAYLOAD SUBSYSTEMS</Card.Title>
                <div className="d-flex justify-content-between align-items-center my-3 p-2 bg-dark-purple rounded">
                  <div>
                    <div className="text-white">Optical Spectrometer</div>
                    <small className="text-muted">Sensor Block: UV-VIS-NIR</small>
                  </div>
                  <Badge bg="success" className="p-2">● {payload.spectrometerStatus.toUpperCase()}</Badge>
                </div>

                <div className="d-flex justify-content-between align-items-center my-3 p-2 bg-dark-purple rounded">
                  <div>
                    <div className="text-white">Cryo IR Camera</div>
                    <small className="text-muted">Thermal Imaging Array</small>
                  </div>
                  <Badge bg="success" className="p-2">● {payload.irCameraStatus.toUpperCase()}</Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={12}>
            <Card className="glass-card border-cyan p-3">
              <Card.Title className="text-cyan mb-3">// HISTORICAL ANOMALY TIMELINE & SYSTEM LOGS</Card.Title>
              <Table responsive variant="dark" className="mb-0 small border border-secondary">
                <thead>
                  <tr className="text-muted">
                    <th>TIMESTAMP</th>
                    <th>SUBSYSTEM</th>
                    <th>EVENT DESCRIPTON</th>
                    <th>SEVERITY</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{new Date().toISOString().split('T')[0]} 06:12:44</td>
                    <td>EPS</td>
                    <td>Solar array entered Earth's shadow corridor (Eclipse phase)</td>
                    <td><Badge bg="secondary">LOW</Badge></td>
                    <td className="text-muted">Auto-switch to battery bank</td>
                  </tr>
                  <tr>
                    <td>{new Date().toISOString().split('T')[0]} 03:22:10</td>
                    <td>COMMS</td>
                    <td>Downlink attenuation drop detected over European Sector</td>
                    <td><Badge bg="warning" text="dark">MEDIUM</Badge></td>
                    <td className="text-success">RESOLVED (Adjusted RF Gain)</td>
                  </tr>
                  <tr>
                    <td>{new Date().toISOString().split('T')[0]} 01:05:00</td>
                    <td>OBC</td>
                    <td>Flash storage block #442 verification fail CRC-32</td>
                    <td><Badge bg="danger">CRITICAL</Badge></td>
                    <td className="text-info">RESOLVED (Mirrored data restored)</td>
                  </tr>
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>

      </Container>
    </>
  );
}