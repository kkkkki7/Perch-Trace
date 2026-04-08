/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { MainLayout } from "./components/MainLayout";
import { BirdIndex } from "./components/BirdIndex";
import { MigrationMap } from "./components/MigrationMap";
import { InfoPanel } from "./components/InfoPanel";
import { GlobalStarMap } from "./components/GlobalStarMap";
import { BIRDS, GLOBAL_HABITATS, BIRD_ORIGINS } from "./constants";

export default function App() {
  const [selectedBirdId, setSelectedBirdId] = useState(BIRDS[0].id);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [view, setView] = useState<'migration' | 'habitats' | 'origins'>('migration');
  
  const selectedBird = BIRDS.find(b => b.id === selectedBirdId) || BIRDS[0];

  // Expose setView to window for InfoPanel (or we could pass it down, but window is quick for this architecture)
  useEffect(() => {
    (window as any).setView = setView;
  }, []);

  return (
    <div className="flex flex-col h-screen w-full text-white font-sans overflow-hidden">
      <Header selectedBird={selectedBird} />
      <MainLayout>
        <BirdIndex selectedId={selectedBirdId} onSelect={setSelectedBirdId} />
        
        {view === 'migration' ? (
          <MigrationMap 
            bird={selectedBird} 
            progress={progress} 
            setProgress={setProgress}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        ) : view === 'habitats' ? (
          <GlobalStarMap 
            points={GLOBAL_HABITATS}
            title="Global Bird Habitats"
            subtitle="Ecological Hotspots & Protected Zones"
            onBack={() => setView('migration')}
          />
        ) : (
          <GlobalStarMap 
            points={BIRD_ORIGINS}
            title="Evolutionary Origins"
            subtitle="Ancestral Roots of Avian Species"
            onBack={() => setView('migration')}
          />
        )}

        <InfoPanel bird={selectedBird} progress={progress} />
      </MainLayout>
    </div>
  );
}
