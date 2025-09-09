import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Send, 
  Mic, 
  MessageCircle, 
  Bot,
  User,
  Leaf,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";

interface Message {
  id: number;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  malayalam?: string;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "നമസ്‌കാരം! ഞാൻ നിങ്ങളുടെ കൃഷി സഖിയാണ്. എനിക്ക് എങ്ങനെ സഹായിക്കാനാകും?",
      malayalam: "Hello! I am your Krishi Sakhi. How can I help you today?",
      sender: 'assistant',
      timestamp: '10:00 AM'
    },
    {
      id: 2,
      content: "My rice crop is showing yellow leaves. What should I do?",
      sender: 'user',
      timestamp: '10:05 AM'
    },
    {
      id: 3,
      content: "നെല്ല് ചെടിയിലെ മഞ്ഞ ഇലകൾ പലതരത്തിൽ ഉണ്ടാകാം:\n\n🌾 **നൈട്രജൻ കുറവ്**: മഞ്ഞ ഇലകൾ താഴെ നിന്ന് തുടങ്ങുന്നു\n💧 **വെള്ളം കെട്ടി നിൽക്കൽ**: വേരുകൾക്ക് ഓക്സിജൻ കുറവ്\n🐛 **ബ്ലാസ്റ്റ് രോഗം**: ഇലകളിൽ തവിട്ട് പൊട്ടുകൾ\n\nനിങ്ങളുടെ വയലിന്റെ ഫോട്ടോ അയച്ചാൽ കൂടുതൽ സഹായിക്കാം.",
      malayalam: "Yellow leaves in rice can be due to several reasons: Nitrogen deficiency, waterlogging, or blast disease. Please send a photo for better diagnosis.",
      sender: 'assistant',
      timestamp: '10:06 AM'
    }
  ]);
  
  const [newMessage, setNewMessage] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message: Message = {
      id: messages.length + 1,
      content: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
    
    setMessages([...messages, message]);
    setNewMessage("");
    
    // Simulate assistant response
    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        content: "ഞാൻ നിങ്ങളുടെ ചോദ്യം മനസ്സിലാക്കുന്നു. കൂടുതൽ വിവരങ്ങൾ ശേഖരിച്ച് ഉടൻ മറുപടി നൽകാം.",
        malayalam: "I understand your question. Let me gather more information and respond shortly.",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice recognition would be implemented here
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="bg-gradient-primary text-primary-foreground">
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            കൃഷി സഖി Chat Assistant
          </CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Ask questions in Malayalam or English. Voice input supported.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-0">
          {/* Quick Action Buttons */}
          <div className="p-4 border-b bg-muted/30">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                <Leaf className="h-3 w-3 mr-1" />
                വിത്ത് തെരഞ്ഞെടുപ്പ്
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                <AlertCircle className="h-3 w-3 mr-1" />
                രോഗ നിർണ്ണയം
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                <CheckCircle className="h-3 w-3 mr-1" />
                വളം ശുപാർശ
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                <Clock className="h-3 w-3 mr-1" />
                സമയക്രമം
              </Badge>
            </div>
          </div>
          
          {/* Chat Messages */}
          <ScrollArea className="h-96 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'assistant' && (
                    <Avatar className="h-8 w-8 bg-primary">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div className={`max-w-xs lg:max-w-md ${
                    message.sender === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted'
                  } rounded-lg p-3`}>
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                    {message.malayalam && message.sender === 'assistant' && (
                      <p className="text-xs opacity-75 mt-2 italic">{message.malayalam}</p>
                    )}
                    <p className="text-xs opacity-75 mt-2">{message.timestamp}</p>
                  </div>
                  
                  {message.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
          
          {/* Input Area */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക... (Type your question...)"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button
                variant={isListening ? "destructive" : "outline"}
                size="icon"
                onClick={toggleVoiceInput}
                className={isListening ? "animate-pulse" : ""}
              >
                <Mic className="h-4 w-4" />
              </Button>
              <Button onClick={handleSendMessage} variant="farming">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              💡 Tip: You can speak in Malayalam or type your questions. Photo uploads supported for crop diagnosis.
            </p>
          </div>
        </CardContent>
      </Card>
      
      {/* Feature Notice */}
      <Card className="mt-6 border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-orange-800">
            <AlertCircle className="h-4 w-4" />
            <p className="text-sm font-medium">
              Full AI assistant features require backend integration with Supabase for real-time processing and Malayalam NLP.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatInterface;