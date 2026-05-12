// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import SideBar from './components/SideBar';
import Ecoles from './pages/ressources/Ecoles';
import Filieres from './pages/ressources/Filieres';
import Cycles from './pages/ressources/Cycles';
import Niveaux from './pages/ressources/Niveaux';
import Specialites from './pages/ressources/Specialites';
import Civilites from './pages/ressources/Civilites';
import Pays from './pages/ressources/Pays';
import Decisions from './pages/ressources/Decisions';
import AnneesAcademiques from './pages/ressources/AnneesAcademiques';
import Parcours from './pages/ressources/Parcours';
import NouveauxEtudiants from './pages/gestion/NouveauxEtudiants';
import ResultatsFinAnnee from './pages/gestion/ResultatsFinAnnee';
import ListeEtudiants from './pages/gestion/ListeEtudiants';
import CertificatsInscription from './pages/gestion/CertificatsInscription';
import GestionInscriptions from './pages/gestion/GestionInscriptions';
import theme from './theme';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <AuthProvider>
          <Box sx={{ display: 'flex' }}>
            <SideBar />
            <Box sx={{ flex: 1 }}>
              <Routes>
                {/* Route publique */}
                <Route path="/login" element={<LoginPage />} />

                {/* Routes protégées */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/ressources/ecoles" element={<Ecoles />} />
                  <Route path="/ressources/filieres" element={<Filieres />} />
                  <Route path="/ressources/cycles" element={<Cycles />} />
                  <Route path="/ressources/niveaux" element={<Niveaux />} />
                  <Route path="/ressources/specialites" element={<Specialites />} />
                  <Route path="/ressources/civilites" element={<Civilites />} />
                  <Route path="/ressources/pays" element={<Pays />} />
                  <Route path="/ressources/decisions" element={<Decisions />} />
                  <Route path="/ressources/annees-academiques" element={<AnneesAcademiques />} />
                  <Route path="/ressources/parcours" element={<Parcours />} />
                  <Route path="/gestion/nouveaux-etudiants" element={<NouveauxEtudiants />} />
                  <Route path="/gestion/resultats-fin-annee" element={<ResultatsFinAnnee />} />
                  <Route path="/gestion/liste-etudiants" element={<ListeEtudiants />} />
                  <Route path="/gestion/certificats-inscription" element={<CertificatsInscription />} />
                  <Route path="/gestion/gestion-inscriptions" element={<GestionInscriptions />} />
                </Route>

                {/* Redirection par défaut */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Box>
          </Box>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

