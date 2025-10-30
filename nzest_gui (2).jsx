import { useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function NZESTInterface() {
  const [buildingArea, setBuildingArea] = useState(1000);
  const [climateZone, setClimateZone] = useState("4A");
  const [renewableRatio, setRenewableRatio] = useState(50);
  const [insulationLevel, setInsulationLevel] = useState(3);
  const [windowToWallRatio, setWindowToWallRatio] = useState(30);
  const [energyResults, setEnergyResults] = useState(null);
  const [carbonFootprint, setCarbonFootprint] = useState(30);

  const COLORS = ["#16a34a", "#4ade80", "#a3e635", "#86efac"];

  const data = [
    { name: "Lighting", value: 25 },
    { name: "HVAC", value: 40 },
    { name: "Envelope", value: 20 },
    { name: "Plug Loads", value: 15 },
  ];

  const trendData = [
    { year: 2020, energy: 120 },
    { year: 2025, energy: 80 },
    { year: 2030, energy: 50 },
    { year: 2035, energy: 0 },
  ];

  const simulateNZEB = () => {
    const total = 100;
    const net = total * (1 - renewableRatio / 100);
    const carbon = 100 - renewableRatio * 0.8;
    const message = net <= 0 ? "Building achieves Net Zero Energy!" : "Further optimization required.";
    setEnergyResults({ total, net, message });
    setCarbonFootprint(carbon);
  };

  const exportAsPDF = () => {
    const input = document.getElementById("nzest-report");
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, width, height);
      pdf.save("NZEST_Report_EricOhene.pdf");
    });
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-gray-50 to-green-100 p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div id="nzest-report" className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-green-800 mb-2 tracking-tight">
            Net Zero Energy Simulation Tool (NZEST)
          </h1>
          <p className="text-gray-700 italic">A novel computational framework for sustainable building design</p>
          <p className="text-sm text-gray-500">Developed by <span className="font-semibold">Eric Ohene</span></p>
        </header>

        <Tabs defaultValue="inputs" className="bg-white rounded-2xl shadow-2xl p-8 border border-green-100">
          <TabsList className="flex flex-wrap justify-around mb-8 border-b pb-3 text-sm font-medium text-green-700">
            <TabsTrigger value="inputs">Input Parameters</TabsTrigger>
            <TabsTrigger value="results">Simulation Results</TabsTrigger>
            <TabsTrigger value="guidelines">Design Guidelines</TabsTrigger>
            <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
            <TabsTrigger value="impact">Sustainability Impact</TabsTrigger>
          </TabsList>

          <TabsContent value="inputs">
            <Card className="mb-8">
              <CardHeader>
                <h2 className="text-xl font-semibold text-green-700">Building Input Parameters</h2>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Building Area (m²)</label>
                  <Input type="number" value={buildingArea} onChange={(e) => setBuildingArea(Number(e.target.value))} />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Climate Zone</label>
                  <Input type="text" value={climateZone} onChange={(e) => setClimateZone(e.target.value)} />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Renewable Energy Ratio (%)</label>
                  <Slider value={[renewableRatio]} onValueChange={(v) => setRenewableRatio(v[0])} max={100} step={1} />
                  <p className="text-sm text-gray-500 mt-1">{renewableRatio}%</p>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Insulation Level (R-value)</label>
                  <Slider value={[insulationLevel]} onValueChange={(v) => setInsulationLevel(v[0])} max={10} step={1} />
                  <p className="text-sm text-gray-500 mt-1">R-{insulationLevel}</p>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Window-to-Wall Ratio (%)</label>
                  <Slider value={[windowToWallRatio]} onValueChange={(v) => setWindowToWallRatio(v[0])} max={100} step={1} />
                  <p className="text-sm text-gray-500 mt-1">{windowToWallRatio}%</p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <Button onClick={simulateNZEB} className="bg-green-700 text-white hover:bg-green-800">
                  Run Simulation
                </Button>
                <Button onClick={exportAsPDF} className="bg-gray-700 text-white hover:bg-gray-800">
                  Download Report (PDF)
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="results">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-green-700">Simulation Outputs</h2>
              </CardHeader>
              <CardContent>
                {energyResults ? (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-lg">Total Energy Demand: {energyResults.total} kWh/m²</p>
                        <p className="text-lg">Net Energy Use: {energyResults.net.toFixed(2)} kWh/m²</p>
                        <p className="font-semibold text-green-700">{energyResults.message}</p>
                      </div>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#16a34a" radius={[10, 10, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">Run a simulation to see results.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-green-700">Energy Performance Analytics</h2>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="energy" stroke="#15803d" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-sm text-gray-600 mt-4">Energy reduction trend over time for net zero pathway visualization.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="impact">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-green-700">Sustainability & Carbon Impact</h2>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={data} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col justify-center">
                  <p className="text-lg text-gray-700">Estimated Carbon Footprint Reduction: <span className="font-semibold text-green-700">{carbonFootprint.toFixed(1)}%</span></p>
                  <p className="text-sm text-gray-500 mt-2">Reflects the projected carbon intensity reduction relative to baseline 2020 buildings.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guidelines">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-green-700">Design Recommendations</h2>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-700">
                <p>• Optimize building orientation and glazing ratio for daylight and solar gains.</p>
                <p>• Integrate high-performance envelopes and natural ventilation strategies.</p>
                <p>• Prioritize passive design before active energy systems.</p>
                <p>• Combine PV systems and energy storage for load balancing.</p>
                <p>• Conduct sensitivity analysis to determine cost-effective efficiency measures.</p>
                <p>• Apply machine learning algorithms to optimize dynamic system behavior for net-zero outcomes.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <footer className="text-center mt-12 text-gray-600 text-sm">
          <p>© 2025 <span className="font-semibold">Eric Ohene</span>. All rights reserved. | <a href="https://www.ericohene-nzest.org" className="text-green-700 hover:underline">www.ericohene-nzest.org</a></p>
        </footer>
      </div>
    </motion.div>
  );
}
