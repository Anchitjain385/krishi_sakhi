import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Droplets,
  Thermometer,
  Tractor,
  Save,
  Edit
} from "lucide-react";

const FarmerProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "രാജു പി നായർ (Raju P Nair)",
    phone: "+91 9876543210",
    email: "raju.nair@gmail.com",
    location: "Kottayam, Kerala",
    village: "Vaikom",
    district: "Kottayam",
    landSize: "2.5",
    soilType: "clay",
    irrigationType: "drip",
    primaryCrop: "rice",
    secondaryCrops: "coconut,pepper",
    farmingExperience: "15",
    notes: "കൈകൊണ്ട് കൃഷി ചെയ്യുന്ന കർഷകൻ. പുതിയ സാങ്കേതികവിദ്യകളിൽ താൽപ്പര്യമുണ്ട്."
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save functionality would integrate with backend
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card className="bg-gradient-primary text-primary-foreground">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-2xl">{formData.name}</CardTitle>
                <CardDescription className="text-primary-foreground/80 flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4" />
                  {formData.location}
                </CardDescription>
              </div>
            </div>
            <Button 
              variant="hero" 
              onClick={() => setIsEditing(!isEditing)}
              className="bg-primary-foreground/20 hover:bg-primary-foreground/30"
            >
              <Edit className="h-4 w-4 mr-2" />
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Personal Information
            </CardTitle>
            <CardDescription>Basic contact and location details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name (Malayalam & English)</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="village">Village</Label>
                <Input
                  id="village"
                  value={formData.village}
                  onChange={(e) => handleInputChange('village', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Select value={formData.district} onValueChange={(value) => handleInputChange('district', value)} disabled={!isEditing}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kottayam">Kottayam</SelectItem>
                    <SelectItem value="alappuzha">Alappuzha</SelectItem>
                    <SelectItem value="ernakulam">Ernakulam</SelectItem>
                    <SelectItem value="thrissur">Thrissur</SelectItem>
                    <SelectItem value="palakkad">Palakkad</SelectItem>
                    <SelectItem value="malappuram">Malappuram</SelectItem>
                    <SelectItem value="kozhikode">Kozhikode</SelectItem>
                    <SelectItem value="wayanad">Wayanad</SelectItem>
                    <SelectItem value="kannur">Kannur</SelectItem>
                    <SelectItem value="kasaragod">Kasaragod</SelectItem>
                    <SelectItem value="thiruvananthapuram">Thiruvananthapuram</SelectItem>
                    <SelectItem value="kollam">Kollam</SelectItem>
                    <SelectItem value="pathanamthitta">Pathanamthitta</SelectItem>
                    <SelectItem value="idukki">Idukki</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Farm Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tractor className="h-5 w-5 text-primary" />
              Farm Details
            </CardTitle>
            <CardDescription>Agricultural land and crop information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="landSize">Land Size (acres)</Label>
                <Input
                  id="landSize"
                  type="number"
                  value={formData.landSize}
                  onChange={(e) => handleInputChange('landSize', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (years)</Label>
                <Input
                  id="experience"
                  type="number"
                  value={formData.farmingExperience}
                  onChange={(e) => handleInputChange('farmingExperience', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="soilType">Soil Type</Label>
              <Select value={formData.soilType} onValueChange={(value) => handleInputChange('soilType', value)} disabled={!isEditing}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clay">Clay (കളിമണ്ണ്)</SelectItem>
                  <SelectItem value="sandy">Sandy (മണൽ മണ്ണ്)</SelectItem>
                  <SelectItem value="loamy">Loamy (എക്കാളമണ്ണ്)</SelectItem>
                  <SelectItem value="laterite">Laterite (ലാറ്ററൈറ്റ്)</SelectItem>
                  <SelectItem value="alluvial">Alluvial (വെള്ളപ്പൊക്ക മണ്ണ്)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="irrigation">Irrigation Type</Label>
              <Select value={formData.irrigationType} onValueChange={(value) => handleInputChange('irrigationType', value)} disabled={!isEditing}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="drip">Drip Irrigation (തുള്ളി നീർവീഴ്ച്ച)</SelectItem>
                  <SelectItem value="sprinkler">Sprinkler (സ്പ്രിങ്ക്ലർ)</SelectItem>
                  <SelectItem value="flood">Flood Irrigation (വെള്ളപ്പൊക്കം)</SelectItem>
                  <SelectItem value="rain">Rain Fed (മഴയെ ആശ്രയിച്ച്)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Crop Information */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-primary" />
              Crop Information
            </CardTitle>
            <CardDescription>Current and planned crops for your farm</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="primaryCrop">Primary Crop</Label>
                <Select value={formData.primaryCrop} onValueChange={(value) => handleInputChange('primaryCrop', value)} disabled={!isEditing}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rice">Rice (നെല്ല്)</SelectItem>
                    <SelectItem value="coconut">Coconut (തേങ്ങ്)</SelectItem>
                    <SelectItem value="pepper">Pepper (കുരുമുളക്)</SelectItem>
                    <SelectItem value="cardamom">Cardamom (ഏലം)</SelectItem>
                    <SelectItem value="rubber">Rubber (റബ്ബർ)</SelectItem>
                    <SelectItem value="banana">Banana (വാഴ)</SelectItem>
                    <SelectItem value="tapioca">Tapioca (കപ്പ)</SelectItem>
                    <SelectItem value="vegetables">Vegetables (പച്ചക്കറി)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Secondary Crops</Label>
                <div className="flex flex-wrap gap-2">
                  {formData.secondaryCrops.split(',').map((crop, index) => (
                    <Badge key={index} variant="outline">{crop}</Badge>
                  ))}
                </div>
                {isEditing && (
                  <Input
                    placeholder="Enter crops separated by commas"
                    value={formData.secondaryCrops}
                    onChange={(e) => handleInputChange('secondaryCrops', e.target.value)}
                  />
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Malayalam/English)</Label>
              <Textarea
                id="notes"
                placeholder="നിങ്ങളുടെ കൃഷിയെക്കുറിച്ച് കൂടുതൽ വിവരങ്ങൾ..."
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                disabled={!isEditing}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {isEditing && (
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} variant="farming">
            <Save className="h-4 w-4 mr-2" />
            Save Profile
          </Button>
        </div>
      )}

      {/* Integration Notice */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-orange-800">
            <Mail className="h-4 w-4" />
            <p className="text-sm">
              <strong>Profile data storage requires Supabase integration</strong> - Connect to save farmer profiles, enable personalized recommendations, and sync across devices.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FarmerProfile;