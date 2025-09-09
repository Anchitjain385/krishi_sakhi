import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Droplets, 
  Thermometer, 
  Wind, 
  Sun, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  MapPin,
  Leaf
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Farm Overview */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            Farm Overview
          </CardTitle>
          <CardDescription>Current status of your agricultural activities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Location</p>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-medium">Kottayam, Kerala</span>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Land Size</p>
              <span className="font-medium">2.5 acres</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Rice Crop Progress</span>
              <span className="text-sm text-muted-foreground">Day 45 of 120</span>
            </div>
            <Progress value={37.5} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Planted</span>
              <span>Growing</span>
              <span>Harvest</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">85%</div>
              <p className="text-xs text-muted-foreground">Health Score</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">12</div>
              <p className="text-xs text-muted-foreground">Activities</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">3</div>
              <p className="text-xs text-muted-foreground">Alerts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weather Widget */}
      <Card className="bg-gradient-water">
        <CardHeader>
          <CardTitle className="text-accent-foreground flex items-center gap-2">
            <Sun className="h-5 w-5" />
            Weather Today
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-foreground">28°C</div>
            <p className="text-accent-foreground/80">Partly Cloudy</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-accent-foreground" />
              <span className="text-accent-foreground">70%</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="h-4 w-4 text-accent-foreground" />
              <span className="text-accent-foreground">12 km/h</span>
            </div>
          </div>
          
          <div className="pt-2">
            <p className="text-xs text-accent-foreground/80">
              Good day for field inspection. Rain expected tomorrow.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      <Card className="border-destructive/50 bg-destructive/5">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Badge variant="destructive" className="w-full justify-start">
              Pest Alert
            </Badge>
            <p className="text-sm">Brown planthopper detected in nearby farms. Inspect your rice crop.</p>
          </div>
          
          <div className="space-y-2">
            <Badge className="w-full justify-start bg-orange-500 hover:bg-orange-600">
              Irrigation Due
            </Badge>
            <p className="text-sm">Field needs watering. Optimal time: 6-8 AM</p>
          </div>
          
          <div className="space-y-2">
            <Badge className="w-full justify-start bg-blue-500 hover:bg-blue-600">
              Scheme Deadline
            </Badge>
            <p className="text-sm">PMKSY application deadline in 5 days</p>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Recent Activities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-border">
            <div>
              <p className="font-medium text-sm">Fertilizer Applied</p>
              <p className="text-xs text-muted-foreground">Urea - 25kg</p>
            </div>
            <span className="text-xs text-muted-foreground">2 days ago</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-border">
            <div>
              <p className="font-medium text-sm">Field Inspection</p>
              <p className="text-xs text-muted-foreground">Crop health check</p>
            </div>
            <span className="text-xs text-muted-foreground">5 days ago</span>
          </div>
          
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="font-medium text-sm">Irrigation</p>
              <p className="text-xs text-muted-foreground">2 hours, drip system</p>
            </div>
            <span className="text-xs text-muted-foreground">1 week ago</span>
          </div>
          
          <Button variant="outline" className="w-full mt-4">
            View All Activities
          </Button>
        </CardContent>
      </Card>

      {/* Market Prices */}
      <Card className="bg-gradient-primary">
        <CardHeader>
          <CardTitle className="text-primary-foreground flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Market Prices
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-primary-foreground font-medium">Rice</span>
              <span className="text-primary-foreground">₹2,850/quintal</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-primary-foreground/80">Today's rate</span>
              <span className="text-green-200">+₹120 ↗</span>
            </div>
          </div>
          
          <div className="space-y-2 pt-2 border-t border-primary-foreground/20">
            <div className="flex justify-between items-center">
              <span className="text-primary-foreground font-medium">Coconut</span>
              <span className="text-primary-foreground">₹32/piece</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-primary-foreground/80">Wholesale</span>
              <span className="text-red-200">-₹2 ↘</span>
            </div>
          </div>
          
          <Button variant="hero" className="w-full mt-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            View More Prices
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;