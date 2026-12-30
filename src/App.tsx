import { Suspense, lazy, useState } from 'react';
import { LoadingPanel } from './components/Common/States';
import { AppShell } from './components/Layout/AppShell';
import { HomePage } from './pages/HomePage';
import type { PageId } from './types/bio';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const DatasetExplorerPage = lazy(() =>
  import('./pages/DatasetExplorerPage').then((m) => ({ default: m.DatasetExplorerPage })),
);
const DiseaseExplorerPage = lazy(() =>
  import('./pages/DiseaseExplorerPage').then((m) => ({ default: m.DiseaseExplorerPage })),
);
const GeneDetailsPage = lazy(() =>
  import('./pages/GeneDetailsPage').then((m) => ({ default: m.GeneDetailsPage })),
);
const NetworkAnalysisPage = lazy(() =>
  import('./pages/NetworkAnalysisPage').then((m) => ({ default: m.NetworkAnalysisPage })),
);
const NetworkVisualizationPage = lazy(() =>
  import('./pages/NetworkVisualizationPage').then((m) => ({ default: m.NetworkVisualizationPage })),
);

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('ALL');
  const [selectedGeneId, setSelectedGeneId] = useState<string>('7157');

  const handleOpenGene = (geneId: string) => {
    setSelectedGeneId(geneId);
    setActivePage('gene-details');
  };

  const handleGenerateNetwork = (diseaseId: string) => {
    setSelectedDiseaseId(diseaseId);
    setActivePage('network');
  };

  const primaryActionLabel =
    activePage === 'network' ? 'Dataset Explorer' : 'Explore Network';
  const handlePrimaryAction = () => {
    if (activePage === 'network') {
      setActivePage('dataset');
    } else {
      setActivePage('network');
    }
  };

  return (
    <AppShell
      activePage={activePage}
      onNavigate={setActivePage}
      onPrimaryAction={handlePrimaryAction}
      primaryActionLabel={primaryActionLabel}
    >
      {activePage === 'home' ? (
        <HomePage
          onNavigate={setActivePage}
          onExploreDisease={handleGenerateNetwork}
        />
      ) : (
        <Suspense fallback={<LoadingPanel label="Loading view..." />}>
          {activePage === 'dashboard' && (
            <DashboardPage onOpenGene={handleOpenGene} onNavigate={setActivePage} />
          )}
          {activePage === 'diseases' && (
            <DiseaseExplorerPage
              selectedDiseaseId={selectedDiseaseId}
              onSelectDiseaseId={setSelectedDiseaseId}
              onGenerateNetwork={handleGenerateNetwork}
              onOpenGene={handleOpenGene}
            />
          )}
          {activePage === 'network' && (
            <NetworkVisualizationPage
              initialDiseaseId={selectedDiseaseId}
              onOpenGene={handleOpenGene}
            />
          )}
          {activePage === 'gene-details' && (
            <GeneDetailsPage
              selectedGeneId={selectedGeneId}
              onSelectGeneId={setSelectedGeneId}
              onExploreDiseaseNetwork={handleGenerateNetwork}
            />
          )}
          {activePage === 'analysis' && (
            <NetworkAnalysisPage onOpenGene={handleOpenGene} />
          )}
          {activePage === 'dataset' && (
            <DatasetExplorerPage onOpenGene={handleOpenGene} />
          )}
          {activePage === 'about' && <AboutPage />}
        </Suspense>
      )}
    </AppShell>
  );
}
