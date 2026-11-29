import { API_BASE_URL } from "@/lib/api";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { Textarea } from "./ui/textarea";
import { 
  Send,
  User,
  Bot,
  Stethoscope,
  TestTube,
  Pill,
  Target
} from "lucide-react";
import Image from "next/image";

interface ChatMessage {
  id: string | number;
  type: "user" | "ai";
  content: string;
  timestamp?: Date;
  suggestions?: string[];
}

export function AIDiagnosisChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatMessageContent = (content: string) => {
    return content.split("\n").map((line, index) => (
      <div key={index} className={line.trim() === "" ? "h-2" : ""}>
        {line}
      </div>
    ));
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    const textarea = inputWrapperRef.current?.querySelector("textarea");
    textarea?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && selectedFiles.length === 0) return;

    const newUserMessage: ChatMessage = {
      id: Date.now(),
      type: "user",
      content: inputMessage || (selectedFiles.length > 0 ? "[Image(s)]" : ""),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("prompt", inputMessage || "");
      selectedFiles.forEach((file) => formData.append("files", file));

      const res = await fetch(`${API_BASE_URL}/doctor/med-gemma`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();

      const newAiMessage: ChatMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: data.response || "No response",
      };

      setMessages((prev) => [...prev, newAiMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
      setSelectedFiles([]);
    }
  };

  const quickActions = [
    { icon: Stethoscope, label: "Symptoms", query: "Help me analyze patient symptoms" },
    { icon: TestTube, label: "Lab Results", query: "I need help interpreting lab results" },
    { icon: Pill, label: "Medications", query: "Help with medication questions" },
    { icon: Target, label: "Diagnosis", query: "Help with differential diagnosis" },
  ];

  return (
    <div className="flex h-full" style={{ background: "rgba(164, 192, 134, 0.3)" }}>
      <Card className="flex-1 flex flex-col bg-white/20 backdrop-blur-sm border border-white/30 shadow-xl">
        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="w-full">
                    {message.type === "user" ? (
                      <div className="flex justify-end mb-3">
                        <div className="flex items-start space-x-2 max-w-[80%]">
                          <div className="flex flex-col items-end flex-1">
                            <div className="bg-[#4B7486] text-white p-3 rounded-xl shadow-sm">
                              {message.content}
                            </div>
                          </div>
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-[#4B7486] text-white">
                              <User className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-start mb-3">
                        <div className="flex items-start space-x-2 max-w-[80%]">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-[#A4C086] text-white">
                              <Bot className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-white/80 backdrop-blur-sm border border-white/30 p-3 rounded-xl shadow-sm">
                            {formatMessageContent(message.content)}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </div>

          {/* Input Section */}
          <div className="p-4 border-t border-white/20 bg-white/10 backdrop-blur-sm">
            {messages.length === 0 && (
              <div className="mb-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2 h-10 bg-white/60 border-white/40 hover:bg-white/80 text-gray-700"
                    onClick={() => handleSuggestionClick(action.query)}
                  >
                    <action.icon className="h-4 w-4" />
                    <span className="text-xs sm:text-sm truncate">{action.label}</span>
                  </Button>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-end space-y-3 sm:space-y-0 sm:space-x-3">
              <div className="flex-1 w-full" ref={inputWrapperRef}>
                <Textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type or paste images here..."
                  className="min-h-[60px] resize-none bg-white/80 border-white/40 text-sm"
                  disabled={isLoading}
                  onPaste={(e) => {
                    const items = e.clipboardData?.items;
                    if (!items) return;
                    const files: File[] = [];
                    for (const item of items) {
                      if (item.kind === "file") {
                        const file = item.getAsFile();
                        if (file) files.push(file);
                      }
                    }
                    if (files.length > 0) {
                      setSelectedFiles((prev) => [...prev, ...files]);
                    }
                  }}
                />
                {selectedFiles.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedFiles.map((file, idx) => (
                      <div key={idx} className="relative w-16 h-16 border rounded overflow-hidden">
                        <Image
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={200}
                          height={200}
                          className="rounded-lg"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={(inputMessage.trim() === "" && selectedFiles.length === 0) || isLoading}
                className="bg-[#F3C788] hover:bg-[#f1c378] text-gray-900 h-10 px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-2 text-center">
              <span className="text-xs text-gray-600">Press Enter to send • Shift + Enter for new line</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
