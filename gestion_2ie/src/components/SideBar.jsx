import React from "react";
import {
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box,
    Tooltip,
    Collapse,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { useNavigate, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import SchoolIcon from '@mui/icons-material/School';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import LayersIcon from '@mui/icons-material/Layers';
import StarIcon from '@mui/icons-material/Star';
import PersonIcon from '@mui/icons-material/Person';
import LanguageIcon from '@mui/icons-material/Language';
import GavelIcon from '@mui/icons-material/Gavel';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import WidgetsIcon from '@mui/icons-material/Widgets';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import BuildIcon from '@mui/icons-material/Build';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ListIcon from '@mui/icons-material/List';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';

const DRAWER_WIDTH = 260;

const ressourcesSubItems = [
    { label: "Écoles", icon: <SchoolIcon />, path: "/ressources/ecoles" },
    { label: "Filières", icon: <LayersIcon />, path: "/ressources/filieres" },
    { label: "Cycles", icon: <TrendingFlatIcon />, path: "/ressources/cycles" },
    { label: "Niveaux", icon: <FormatListNumberedIcon />, path: "/ressources/niveaux" },
    { label: "Spécialités", icon: <StarIcon />, path: "/ressources/specialites" },
    { label: "Civilités", icon: <PersonIcon />, path: "/ressources/civilites" },
    { label: "Pays", icon: <LanguageIcon />, path: "/ressources/pays" },
    { label: "Décisions", icon: <GavelIcon />, path: "/ressources/decisions" },
    { label: "Années académiques", icon: <CalendarTodayIcon />, path: "/ressources/annees-academiques" },
    { label: "Parcours", icon: <AutoStoriesIcon />, path: "/ressources/parcours" },
];

const gestionSubItems = [
    { label: "Nouveaux étudiants", icon: <PersonAddIcon />, path: "/gestion/nouveaux-etudiants" },
    { label: "Résultats fin d'année", icon: <AssignmentIcon />, path: "/gestion/resultats-fin-annee" },
    { label: "Liste des étudiants", icon: <ListIcon />, path: "/gestion/liste-etudiants" },
    { label: "Certificats d'inscription", icon: <CardMembershipIcon />, path: "/gestion/certificats-inscription" },
    { label: "Gestion des inscriptions", icon: <AppRegistrationIcon />, path: "/gestion/gestion-inscriptions" },
];

const DrawerContent = ({ openRessources, setOpenRessources, openGestion, setOpenGestion, handleNavigate }) => (
    <Box sx={{ width: DRAWER_WIDTH, p: 1, pt: 7 }} role="presentation">
        <List>
            <ListItemButton onClick={() => setOpenRessources((prev) => !prev)}>
                <ListItemIcon>
                    <WidgetsIcon />
                </ListItemIcon>
                <ListItemText primary="Ressources" />
                {openRessources ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>

            <Collapse in={openRessources} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {ressourcesSubItems.map(({ label, icon, path }) => (
                        <ListItemButton key={label} sx={{ pl: 4 }} onClick={() => handleNavigate(path)}>
                            <ListItemIcon>{icon}</ListItemIcon>
                            <ListItemText primary={label} />
                        </ListItemButton>
                    ))}
                </List>
            </Collapse>

            <ListItemButton onClick={() => setOpenGestion((prev) => !prev)}>
                <ListItemIcon>
                    <BuildIcon />
                </ListItemIcon>
                <ListItemText primary="Gestion" />
                {openGestion ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>

            <Collapse in={openGestion} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {gestionSubItems.map(({ label, icon, path }) => (
                        <ListItemButton key={label} sx={{ pl: 4 }} onClick={() => handleNavigate(path)}>
                            <ListItemIcon>{icon}</ListItemIcon>
                            <ListItemText primary={label} />
                        </ListItemButton>
                    ))}
                </List>
            </Collapse>
        </List>
    </Box>
);

function SideBar() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const location = useLocation();
    const [openMobile, setOpenMobile] = React.useState(false);
    const [openRessources, setOpenRessources] = React.useState(false);
    const [openGestion, setOpenGestion] = React.useState(false);
    const navigate = useNavigate();

    // Masquer le sidebar sur la page de login
    if (location.pathname === '/login') {
        return null;
    }

    const toggleDrawer = (nextOpen) => (event) => {
        if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
            return;
        }
        setOpenMobile(nextOpen);
    };

    const handleNavigate = (path) => {
        navigate(path);
        setOpenMobile(false);
    };

    // Sur mobile: burger menu temporaire
    if (isMobile) {
        return (
            <>
                <Tooltip title="Ouvrir le menu">
                    <IconButton
                        color="inherit"
                        onClick={toggleDrawer(true)}
                        sx={{
                            position: 'fixed',
                            left: 16,
                            top: 10,
                            zIndex: (theme) => theme.zIndex.drawer + 1,
                            bgcolor: 'background.paper',
                            boxShadow: 1,
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Tooltip>

                <Drawer anchor="left" open={openMobile} onClose={toggleDrawer(false)}>
                    <DrawerContent
                        openRessources={openRessources}
                        setOpenRessources={setOpenRessources}
                        openGestion={openGestion}
                        setOpenGestion={setOpenGestion}
                        handleNavigate={handleNavigate}
                    />
                </Drawer>
            </>
        );
    }

    // Sur desktop: sidebar permanent
    return (
        <>
            <Drawer
                variant="permanent"
                anchor="left"
                sx={{
                    width: DRAWER_WIDTH,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: DRAWER_WIDTH,
                        boxSizing: 'border-box',
                    },
                }}
            >
                <DrawerContent
                    openRessources={openRessources}
                    setOpenRessources={setOpenRessources}
                    openGestion={openGestion}
                    setOpenGestion={setOpenGestion}
                    handleNavigate={handleNavigate}
                />
            </Drawer>

            {/* Spacer pour décaler le contenu */}
            <Box sx={{ width: DRAWER_WIDTH, flexShrink: 0 }} />
        </>
    );
}

export default SideBar;
