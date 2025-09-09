import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageCircle, User, Activity, Bell, TrendingUp, Droplets, Sun, Cloud } from "lucide-react";
import heroImage from "@/assets/hero-farming.jpg";
import FarmerProfile from "@/components/FarmerProfile";
import ChatInterface from "@/components/ChatInterface";
import Dashboard from "@/components/Dashboard";
import ActivityTracker from "@/components/ActivityTracker";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Kerala farmers using technology"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
              കൃഷി സഖി
              <span className="block text-2xl lg:text-3xl mt-2 opacity-90">
                Krishi Sakhi
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Your AI-powered farming companion for personalized agricultural guidance in Kerala
            </p>
            <p className="text-lg text-primary-foreground/80 mb-10 max-w-3xl mx-auto">
              Get timely advice, track your farming activities, and boost your crop yield with intelligent recommendations tailored to your farm's unique conditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Start Farming Journey
              </Button>
              <Button variant="earth" size="lg" className="text-lg px-8 py-4">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Your Digital Farming Assistant
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed specifically for Kerala's smallholder farmers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center hover:shadow-soft transition-smooth">
              <CardHeader>
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Chat in Malayalam</CardTitle>
                <CardDescription>
                  Voice and text support in your native language
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-soft transition-smooth">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Smart Advisory</CardTitle>
                <CardDescription>
                  Personalized recommendations based on your farm
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-soft transition-smooth">
              <CardHeader>
                <Activity className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Activity Tracking</CardTitle>
                <CardDescription>
                  Log and monitor all your farming activities
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center hover:shadow-soft transition-smooth">
              <CardHeader>
                <Bell className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Smart Alerts</CardTitle>
                <CardDescription>
                  Timely reminders for critical farming tasks
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Weather and Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-gradient-water">
              <CardHeader className="text-center">
                <Droplets className="h-10 w-10 text-accent-foreground mx-auto" />
                <CardTitle className="text-accent-foreground">Today's Weather</CardTitle>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Cloud className="h-8 w-8 text-accent-foreground" />
                  <span className="text-2xl font-bold text-accent-foreground">28°C</span>
                </div>
                <p className="text-accent-foreground/80">Partly cloudy, 70% humidity</p>
              </CardHeader>
            </Card>
            
            <Card className="bg-gradient-primary">
              <CardHeader className="text-center">
                <TrendingUp className="h-10 w-10 text-primary-foreground mx-auto" />
                <CardTitle className="text-primary-foreground">Active Farmers</CardTitle>
                <div className="text-3xl font-bold text-primary-foreground mt-4">2,847</div>
                <p className="text-primary-foreground/80">Using Krishi Sakhi</p>
              </CardHeader>
            </Card>
            
            <Card className="bg-gradient-earth">
              <CardHeader className="text-center">
                <Sun className="h-10 w-10 text-foreground mx-auto" />
                <CardTitle className="text-foreground">Success Stories</CardTitle>
                <div className="text-3xl font-bold text-foreground mt-4">95%</div>
                <p className="text-foreground/80">Improved yield reported</p>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Application Interface */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Farming Assistant Interface
              </h2>
              <p className="text-muted-foreground">
                Explore the key features of your digital farming companion
              </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
                <TabsTrigger value="profile">Farm Profile</TabsTrigger>
                <TabsTrigger value="activity">Activities</TabsTrigger>
              </TabsList>
              
              <TabsContent value="dashboard" className="mt-6">
                <Dashboard />
              </TabsContent>
              
              <TabsContent value="chat" className="mt-6">
                <ChatInterface />
              </TabsContent>
              
              <TabsContent value="profile" className="mt-6">
                <FarmerProfile />
              </TabsContent>
              
              <TabsContent value="activity" className="mt-6">
                <ActivityTracker />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of Kerala farmers already using Krishi Sakhi to improve their agricultural practices
          </p>
          <div className="space-y-4">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Get Started Today
            </Button>
            <p className="text-sm opacity-75">
              * Supported by Government of Kerala initiative
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;