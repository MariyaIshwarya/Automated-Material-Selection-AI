import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const API_BASE = 'http://localhost:9000/api';

export function MaterialDatabase() {
  const [requirements, setRequirements] = useState({
    domain: '',
    minTemp: '-50',
    maxTemp: '200',
    tensileLoad: '500',
    yieldLoad: '400',
    pressure: '10',
    humidity: '60%',
    corrosiveAgents: 'Saltwater, mild acids',
    customStandard: ''
  });

  const [selectedStandards, setSelectedStandards] = useState(['ASTM']);
  const [activeTab, setActiveTab] = useState('requirements');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const standards = ['ASTM', 'EN', 'ISO', 'DIN', 'ASME', 'SAE', 'JIS'];

  const toggleStandard = (standard: string) => {
    setSelectedStandards(prev => 
      prev.includes(standard) 
        ? prev.filter(s => s !== standard)
        : [...prev, standard]
    );
  };

  const addCustomStandard = () => {
    if (requirements.customStandard.trim()) {
      setSelectedStandards(prev => [...prev, requirements.customStandard.trim()]);
      setRequirements(prev => ({ ...prev, customStandard: '' }));
    }
  };

  const getMaterialRecommendations = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/recommendations/get-recommendations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...requirements,
          standards: selectedStandards
        })
      });
      
      if (!response.ok) throw new Error('Failed to get recommendations');
      
      const data = await response.json();
      setRecommendations(data.recommendations);
      setActiveTab('recommendations');
    } catch (error) {
      console.error('Error getting recommendations:', error);
      alert('Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Industrial Materials Selection Assistant
          </h1>
          <p className="text-gray-600">
            AI-powered material recommendations for industrial engineering applications
          </p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="requirements" className="text-sm font-medium">
              Requirements
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="text-sm font-medium text-gray-400">
              Recommendations
            </TabsTrigger>
          </TabsList>

          {/* Requirements Tab */}
          <TabsContent value="requirements">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Application Requirements
                </CardTitle>
                <CardDescription>
                  Enter your application parameters for AI-powered material recommendation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Domain Selection */}
                <div className="space-y-2">
                  <Label htmlFor="domain" className="text-sm font-medium text-gray-700">
                    Choose a Domain
                  </Label>
                  <Select
                    value={requirements.domain}
                    onValueChange={(value) => setRequirements(prev => ({ ...prev, domain: value }))}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select industrial domain" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-sm border border-gray-200 shadow-lg">
                      <SelectItem value="cryogenics" className="hover:bg-gray-100/80">Cryogenics</SelectItem>
                      <SelectItem value="mining" className="hover:bg-gray-100/80">Mining</SelectItem>
                      <SelectItem value="oil-gas" className="hover:bg-gray-100/80">Oil & Gas</SelectItem>
                      <SelectItem value="subsea" className="hover:bg-gray-100/80">Subsea</SelectItem>
                      <SelectItem value="hygienic" className="hover:bg-gray-100/80">Hygienic</SelectItem>
                      <SelectItem value="power-systems" className="hover:bg-gray-100/80">Power Systems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Temperature Requirements */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="minTemp" className="text-sm font-medium text-gray-700">
                      Minimum Temperature (°C)
                    </Label>
                    <Input
                      id="minTemp"
                      value={requirements.minTemp}
                      onChange={(e) => setRequirements(prev => ({ ...prev, minTemp: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxTemp" className="text-sm font-medium text-gray-700">
                      Maximum Temperature (°C)
                    </Label>
                    <Input
                      id="maxTemp"
                      value={requirements.maxTemp}
                      onChange={(e) => setRequirements(prev => ({ ...prev, maxTemp: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Load Requirements */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="tensileLoad" className="text-sm font-medium text-gray-700">
                      Tensile Load (MPa)
                    </Label>
                    <Input
                      id="tensileLoad"
                      value={requirements.tensileLoad}
                      onChange={(e) => setRequirements(prev => ({ ...prev, tensileLoad: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yieldLoad" className="text-sm font-medium text-gray-700">
                      Yield Load (MPa)
                    </Label>
                    <Input
                      id="yieldLoad"
                      value={requirements.yieldLoad}
                      onChange={(e) => setRequirements(prev => ({ ...prev, yieldLoad: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Environmental Conditions */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="pressure" className="text-sm font-medium text-gray-700">
                      Pressure (MPa)
                    </Label>
                    <Input
                      id="pressure"
                      value={requirements.pressure}
                      onChange={(e) => setRequirements(prev => ({ ...prev, pressure: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="humidity" className="text-sm font-medium text-gray-700">
                      Humidity Level
                    </Label>
                    <Input
                      id="humidity"
                      value={requirements.humidity}
                      onChange={(e) => setRequirements(prev => ({ ...prev, humidity: e.target.value }))}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Corrosive Agents */}
                <div className="space-y-2">
                  <Label htmlFor="corrosiveAgents" className="text-sm font-medium text-gray-700">
                    Corrosive Agents
                  </Label>
                  <Textarea
                    id="corrosiveAgents"
                    value={requirements.corrosiveAgents}
                    onChange={(e) => setRequirements(prev => ({ ...prev, corrosiveAgents: e.target.value }))}
                    className="w-full h-20 resize-none"
                    placeholder="Describe the corrosive environment..."
                  />
                </div>

                {/* Industry Standards */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Industry Standards
                    </Label>
                    <div className="flex items-center gap-2 mb-3">
                      {selectedStandards.map((standard) => (
                        <Badge key={standard} className="bg-blue-600 text-white px-3 py-1">
                          {standard}
                          <button
                            onClick={() => setSelectedStandards(prev => prev.filter(s => s !== standard))}
                            className="ml-2 text-white hover:text-gray-200"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Select common standards:
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {standards.map((standard) => (
                        <button
                          key={standard}
                          onClick={() => toggleStandard(standard)}
                          className={`px-3 py-1 text-sm border rounded ${
                            selectedStandards.includes(standard)
                              ? 'bg-gray-200 border-gray-400 text-gray-700'
                              : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {standard}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Standard Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add custom standard"
                      value={requirements.customStandard}
                      onChange={(e) => setRequirements(prev => ({ ...prev, customStandard: e.target.value }))}
                      className="flex-1"
                    />
                    <Button
                      onClick={addCustomStandard}
                      variant="outline"
                      className="px-4"
                    >
                      +
                    </Button>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  onClick={getMaterialRecommendations}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-base font-medium"
                >
                  {loading ? 'Getting Recommendations...' : 'Get Material Recommendations'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Material Recommendations</CardTitle>
                <CardDescription>AI-generated material suggestions based on your requirements</CardDescription>
              </CardHeader>
              <CardContent>
                {recommendations.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    Submit requirements to get AI-powered recommendations
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recommendations.map((material, index) => (
                      <Card key={index} className="border-l-4 border-l-blue-500">
                        <CardContent className="pt-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-lg font-semibold">{material.material_name}</h3>
                              <p className="text-gray-600">{material.application}</p>
                            </div>
                            <Badge className="bg-green-100 text-green-800">
                              {material.match_score}% Match
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div>
                              <p className="text-sm text-gray-500">Tensile Strength</p>
                              <p className="font-medium">{material.tensile_strength} MPa</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Yield Strength</p>
                              <p className="font-medium">{material.yield_strength} MPa</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Max Temperature</p>
                              <p className="font-medium">{material.max_temperature}°C</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Sustainability</p>
                              <p className="font-medium">{material.sustainability_score}/10</p>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <p className="text-sm text-gray-500 mb-2">Standards</p>
                            <p className="text-sm">{material.standard}</p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-gray-500 mb-2">Why this material matches:</p>
                            <ul className="text-sm space-y-1">
                              {material.reasons.map((reason, idx) => (
                                <li key={idx} className="flex items-center">
                                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                  {reason}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}