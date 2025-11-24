import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MainCanvas from './components/MainCanvas';
import PromptInput from './components/PromptInput';
import AgentSidebar from './components/AgentSidebar';
import FilesSidebar from './components/FilesSidebar';
import { AgentType } from './types';
import { generateImage, generateCreativeText } from './services/gemini';

const App: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentType>(AgentType.OPTIMIZER);
  const [prompt, setPrompt] = useState("Replace the 'Running' font with a more creative serif font to make it more elegant, expressive, and visually striking, sophisticated, and brand-defining than the current one.");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);

  // Handles the generation based on user intent
  const handleGenerate = async (userPrompt: string) => {
    setIsGenerating(true);
    
    try {
      const lowercasePrompt = userPrompt.toLowerCase();
      
      // Naive intent detection to demonstrate functionality
      if (lowercasePrompt.includes('font') || lowercasePrompt.includes('text') || lowercasePrompt.includes('copy')) {
         // Text generation intent
         const result = await generateCreativeText(userPrompt, "Marketing banner for running shoes, current slogan: 'Engineered Comfort, Maximum Running Speed'");
         setGeneratedText(result);
      } else {
         // Image generation intent (default)
         const result = await generateImage(userPrompt);
         if (result) {
            setGeneratedImage(result);
         }
      }
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative w-full h-screen bg-dark-bg text-white overflow-hidden selection:bg-blue-500/30">
      
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full mix-blend-screen"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full mix-blend-screen"></div>
         <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-indigo-900/10 blur-[100px] rounded-full mix-blend-screen"></div>
      </div>

      <Header />
      
      <main className="w-full h-full relative pt-16 pb-24">
        <MainCanvas generatedImage={generatedImage} generatedText={generatedText} />
      </main>

      <PromptInput 
        onGenerate={handleGenerate} 
        isGenerating={isGenerating} 
        currentPrompt={prompt}
        setPrompt={setPrompt}
      />
      
      <AgentSidebar selectedAgent={selectedAgent} onSelect={setSelectedAgent} />
      <FilesSidebar />
      
    </div>
  );
};

export default App;