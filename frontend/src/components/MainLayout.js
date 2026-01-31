import React, { useState } from 'react';
import {
    Box, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton,
    ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, Menu, MenuItem, Tooltip, Container
} from '@mui/material';
import {
    Menu as MenuIcon, ChevronLeft, Dashboard, People, School,
    Description, AttachMoney, Settings, ExitToApp, Class, Assignment,
    Person, AccountCircle
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ROLES } from '../utils/constants';

const drawerWidth = 260;

const MainLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [open, setOpen] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);

    const toggleDrawer = () => {
        setOpen(!open);
    };

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const menuItems = {
        [ROLES.MAIN_ADMIN]: [
            { text: 'Dashboard', icon: <Dashboard />, path: '/admin/dashboard' },
            { text: 'User Management', icon: <People />, path: '/admin/users' },
            { text: 'Approvals', icon: <Assignment />, path: '/admin/approvals' },
            { text: 'Enrollments', icon: <School />, path: '/admin/enrollments' },
            { text: 'System Settings', icon: <Settings />, path: '/admin/settings' },
        ],
        [ROLES.STUDENT]: [
            { text: 'Dashboard', icon: <Dashboard />, path: '/student/dashboard' },
            { text: 'My Profile', icon: <Person />, path: '/student/profile' },
            { text: 'My Courses', icon: <Class />, path: '/student/courses' },
            { text: 'Fees & Payments', icon: <AttachMoney />, path: '/student/fees' },
        ],
        [ROLES.FACULTY_STAFF]: [
            { text: 'Dashboard', icon: <Dashboard />, path: '/faculty/dashboard' },
            { text: 'My Courses', icon: <Class />, path: '/faculty/courses' },
            { text: 'Grading', icon: <Assignment />, path: '/faculty/grading' },
        ],
        [ROLES.ADMISSION_OFFICER]: [
            { text: 'Dashboard', icon: <Dashboard />, path: '/admission/dashboard' },
            { text: 'Applications', icon: <Description />, path: '/admission/dashboard' }, // Reusing dashboard for now
        ],
        [ROLES.FINANCIAL_OFFICER]: [
            { text: 'Dashboard', icon: <Dashboard />, path: '/finance/dashboard' },
            { text: 'Payments', icon: <AttachMoney />, path: '/finance/dashboard' },
        ],
    };

    const currentMenu = menuItems[user?.role_name] || [];

    return (
        <Box sx={{ display: 'flex' }}>
            <AppBar position="absolute" open={open} sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                bgcolor: 'white',
                color: 'text.primary',
                boxShadow: 1,
                transition: (theme) => theme.transitions.create(['width', 'margin'], {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.leavingScreen,
                }),
                ...(open && {
                    marginLeft: drawerWidth,
                    width: `calc(100% - ${drawerWidth}px)`,
                    transition: (theme) => theme.transitions.create(['width', 'margin'], {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                }),
            }}>
                <Toolbar sx={{ pr: '24px' }}>
                    <IconButton
                        edge="start"
                        color="inherit"
                        aria-label="open drawer"
                        onClick={toggleDrawer}
                        sx={{ marginRight: '36px', ...(open && { display: 'none' }) }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1, fontWeight: 'bold', background: 'linear-gradient(45deg, #4f46e5, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        University ERP
                    </Typography>

                    {/* User Profile */}
                    <Box display="flex" alignItems="center">
                        <Box mr={2} textAlign="right" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            <Typography variant="subtitle2" fontWeight="bold">{user?.full_name}</Typography>
                            <Typography variant="caption" color="textSecondary">{user?.role_display_name}</Typography>
                        </Box>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleMenu}
                            color="inherit"
                        >
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                                {user?.full_name ? user.full_name[0] : <AccountCircle />}
                            </Avatar>
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorEl}
                            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                            keepMounted
                            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                        >
                            <MenuItem onClick={handleClose}>Profile</MenuItem>
                            <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>Logout</MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            <Drawer
                variant="permanent"
                open={open}
                sx={(theme) => ({
                    '& .MuiDrawer-paper': {
                        position: 'relative',
                        whiteSpace: 'nowrap',
                        width: drawerWidth,
                        transition: theme.transitions.create('width', {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen,
                        }),
                        boxSizing: 'border-box',
                        bgcolor: '#1e293b', // Slate 800
                        color: '#f8fafc',
                        ...(!open && {
                            overflowX: 'hidden',
                            transition: theme.transitions.create('width', {
                                easing: theme.transitions.easing.sharp,
                                duration: theme.transitions.duration.leavingScreen,
                            }),
                            width: theme.spacing(7),
                            [theme.breakpoints.up('sm')]: {
                                width: theme.spacing(9),
                            },
                        }),
                    },
                })}
            >
                <Toolbar
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        px: [1],
                        bgcolor: '#0f172a' // Slate 900
                    }}
                >
                    <IconButton onClick={toggleDrawer} sx={{ color: 'white' }}>
                        <ChevronLeft />
                    </IconButton>
                </Toolbar>
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                <List component="nav">
                    {currentMenu.map((item) => (
                        <ListItemButton
                            key={item.text}
                            onClick={() => navigate(item.path)}
                            selected={location.pathname === item.path}
                            sx={{
                                '&.Mui-selected': {
                                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                                    borderLeft: '4px solid #6366f1',
                                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.12)' }
                                },
                                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
                                mb: 0.5,
                                mx: 1,
                                borderRadius: 1
                            }}
                        >
                            <ListItemIcon sx={{ color: location.pathname === item.path ? '#818cf8' : '#94a3b8' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.text}
                                primaryTypographyProps={{
                                    fontWeight: location.pathname === item.path ? 600 : 400,
                                    fontSize: '0.95rem'
                                }}
                            />
                        </ListItemButton>
                    ))}
                    <Divider sx={{ my: 2, bgcolor: 'rgba(255,255,255,0.1)' }} />
                    <ListItemButton onClick={handleLogout} sx={{ mx: 1, borderRadius: 1, color: '#f87171' }}>
                        <ListItemIcon sx={{ color: '#f87171' }}>
                            <ExitToApp />
                        </ListItemIcon>
                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </List>
            </Drawer>

            <Box
                component="main"
                sx={{
                    backgroundColor: (theme) =>
                        theme.palette.mode === 'light'
                            ? theme.palette.grey[100]
                            : theme.palette.grey[900],
                    flexGrow: 1,
                    height: '100vh',
                    overflow: 'auto',
                }}
            >
                <Toolbar /> {/* Spacer for AppBar */}
                <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
                    {children}
                </Container>
            </Box>
        </Box>
    );
};

export default MainLayout;
