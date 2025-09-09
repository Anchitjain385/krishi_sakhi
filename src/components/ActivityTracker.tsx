import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { 
  Plus, 
  Calendar as CalendarIcon,
  Droplets,
  Bug,
  Scissors,
  Tractor,
  Beaker,
  Sprout,
  TrendingUp,
  Filter,
  Download
} from "lucide-react";

interface Activity {
  id: number;
  type: string;
  title: string;
  description: string;
  date: string;
  malayalam?: string;
  category: 'sowing' | 'irrigation' | 'fertilizer' | 'pesticide' | 'harvest' | 'inspection';
}

const ActivityTracker = () => {
  const [activities] = useState<Activity[]>([
    {
      id: 1,
      type: 'fertilizer',
      title: 'Urea Application',
      description: 'Applied 25kg urea fertilizer to rice field',
      malayalam: '25 കിലോ യൂറിയ വള നെല്ല് വയലിൽ ഇട്ടു',
      date: '2024-01-15',
      category: 'fertilizer'
    },
    {
      id: 2,
      type: 'irrigation',
      title: 'Drip Irrigation',
      description: 'Ran drip system for 2 hours in section A',
      malayalam: 'എ ഭാഗത്ത് 2 മണിക്കൂർ തുള്ളി നീർവീഴ്ച്ച നടത്തി',
      date: '2024-01-10',
      category: 'irrigation'
    },
    {
      id: 3,
      type: 'inspection',
      title: 'Pest Inspection',
      description: 'Checked for brown planthopper damage',
      malayalam: 'തവിട്ട് ചാട്ടപ്പുഴുവിന്റെ ദോഷം പരിശോധിച്ചു',
      date: '2024-01-08',
      category: 'inspection'
    },
    {
      id: 4,
      type: 'sowing',
      title: 'Seed Planting',
      description: 'Planted new variety rice seeds in field B',
      malayalam: 'ബി വയലിൽ പുതിയ ഇനം നെൽ വിത്ത് നട്ടു',
      date: '2024-01-05',
      category: 'sowing'
    }
  ]);

  const [newActivity, setNewActivity] = useState({
    type: '',
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    category: 'irrigation' as const
  });

  const [filterCategory, setFilterCategory] = useState<string>('all');

  const activityIcons = {
    sowing: Sprout,
    irrigation: Droplets,
    fertilizer: Beaker,
    pesticide: Bug,
    harvest: Scissors,
    inspection: TrendingUp
  };

  const filteredActivities = filterCategory === 'all' 
    ? activities 
    : activities.filter(activity => activity.category === filterCategory);

  const handleAddActivity = () => {
    // Activity would be added to backend via Supabase
    console.log('Adding activity:', newActivity);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Activity Tracker</h2>
          <p className="text-muted-foreground">കൃഷി പ്രവർത്തനങ്ങൾ രേഖപ്പെടുത്തുക</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="farming">
            <Plus className="h-4 w-4 mr-2" />
            Add Activity
          </Button>
        </div>
      </div>

      <Tabs defaultValue="log" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="log">Activity Log</TabsTrigger>
          <TabsTrigger value="add">Add New</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>
        
        {/* Activity Log */}
        <TabsContent value="log" className="space-y-4">
          {/* Filter Bar */}
          <div className="flex flex-wrap gap-4 items-center justify-between bg-muted/30 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Label>Filter by Category:</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Activities</SelectItem>
                  <SelectItem value="sowing">വിത്ത് (Sowing)</SelectItem>
                  <SelectItem value="irrigation">നീരൊഴിക്കൽ (Irrigation)</SelectItem>
                  <SelectItem value="fertilizer">വളം (Fertilizer)</SelectItem>
                  <SelectItem value="pesticide">കീടനാശിനി (Pesticide)</SelectItem>
                  <SelectItem value="harvest">വിളവെടുപ്പ് (Harvest)</SelectItem>
                  <SelectItem value="inspection">പരിശോധന (Inspection)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="outline">{filteredActivities.length} activities</Badge>
              <Badge variant="secondary">This Month: 12</Badge>
            </div>
          </div>

          {/* Activity List */}
          <div className="grid gap-4">
            {filteredActivities.map((activity) => {
              const IconComponent = activityIcons[activity.category];
              return (
                <Card key={activity.id} className="hover:shadow-soft transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${
                        activity.category === 'irrigation' ? 'bg-blue-100 text-blue-600' :
                        activity.category === 'fertilizer' ? 'bg-green-100 text-green-600' :
                        activity.category === 'sowing' ? 'bg-emerald-100 text-emerald-600' :
                        activity.category === 'pesticide' ? 'bg-red-100 text-red-600' :
                        activity.category === 'harvest' ? 'bg-orange-100 text-orange-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-foreground">{activity.title}</h3>
                          <Badge variant="outline">{activity.date}</Badge>
                        </div>
                        
                        <p className="text-muted-foreground mb-2">{activity.description}</p>
                        
                        {activity.malayalam && (
                          <p className="text-sm text-primary font-medium">{activity.malayalam}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
        
        {/* Add New Activity */}
        <TabsContent value="add" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add New Activity</CardTitle>
              <CardDescription>പുതിയ കൃഷി പ്രവർത്തനം രേഖപ്പെടുത്തുക</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Activity Category</Label>
                  <Select value={newActivity.category} onValueChange={(value: any) => setNewActivity(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sowing">വിത്ത് (Sowing)</SelectItem>
                      <SelectItem value="irrigation">നീരൊഴിക്കൽ (Irrigation)</SelectItem>
                      <SelectItem value="fertilizer">വളം (Fertilizer)</SelectItem>
                      <SelectItem value="pesticide">കീടനാശിനി (Pesticide)</SelectItem>
                      <SelectItem value="harvest">വിളവെടുപ്പ് (Harvest)</SelectItem>
                      <SelectItem value="inspection">പരിശോധന (Inspection)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newActivity.date}
                    onChange={(e) => setNewActivity(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="title">Activity Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Morning irrigation, Fertilizer application..."
                  value={newActivity.title}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description (English & Malayalam)</Label>
                <Textarea
                  id="description"
                  placeholder="വിവരണം ഇവിടെ എഴുതുക... / Write description here..."
                  value={newActivity.description}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>
              
              <div className="flex gap-4 pt-4">
                <Button onClick={handleAddActivity} variant="farming">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Activity
                </Button>
                <Button variant="outline">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common farming activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Droplets className="h-6 w-6 text-blue-500" />
                  <span className="text-xs">വെള്ളം</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Beaker className="h-6 w-6 text-green-500" />
                  <span className="text-xs">വളം</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Bug className="h-6 w-6 text-red-500" />
                  <span className="text-xs">കീടനാശിനി</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <TrendingUp className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">പരിശോധന</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Scissors className="h-6 w-6 text-orange-500" />
                  <span className="text-xs">വിളവെടുപ്പ്</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Tractor className="h-6 w-6 text-gray-500" />
                  <span className="text-xs">മറ്റുള്ളവ</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Calendar View */}
        <TabsContent value="calendar" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Activity Calendar</CardTitle>
                <CardDescription>Select a date to view activities</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  className="rounded-md border"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
                <CardDescription>Activity breakdown for current month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-700">8</div>
                    <p className="text-sm text-blue-600">Irrigation</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Beaker className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-700">3</div>
                    <p className="text-sm text-green-600">Fertilizer</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-700">5</div>
                    <p className="text-sm text-purple-600">Inspection</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <Scissors className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-700">2</div>
                    <p className="text-sm text-orange-600">Harvest</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Integration Notice */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-orange-800">
            <CalendarIcon className="h-4 w-4" />
            <p className="text-sm">
              <strong>Activity tracking requires Supabase integration</strong> - Connect to store activity logs, generate reports, and sync data across devices for comprehensive farm management.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityTracker;