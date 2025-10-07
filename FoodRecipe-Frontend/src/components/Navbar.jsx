import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Typography,
  Switch as MuiSwitch,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Book as BookIcon,
  Restaurant as RestaurantIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { ThemeContext } from "../ThemeContext";

const Sidebar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <IconButton
        edge="start"
        color="inherit"
        aria-label="menu"
        onClick={toggleMobileMenu}
        style={{ position: "fixed", top: 16, left: 16 }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer anchor="left" open={mobileMenuOpen} onClose={toggleMobileMenu}>
        <div style={{ width: 250, padding: "1rem" }}>
          <Typography variant="h6" gutterBottom>
            CulinaryCanvas
          </Typography>
          <MuiSwitch
            checked={theme === "dark"}
            onChange={toggleTheme}
            style={{ marginBottom: "1rem" }}
          />
          <List>
            <ListItem button component={Link} to="/recipes/browse" onClick={toggleMobileMenu}>
              <ListItemIcon>
                <BookIcon />
              </ListItemIcon>
              <ListItemText primary="Browse Recipes" />
            </ListItem>
            <ListItem button component={Link} to="/recipes/create" onClick={toggleMobileMenu}>
              <ListItemIcon>
                <RestaurantIcon />
              </ListItemIcon>
              <ListItemText primary="Create Recipe" />
            </ListItem>
            <ListItem button component={Link} to="/recipes/my" onClick={toggleMobileMenu}>
              <ListItemIcon>
                <RestaurantIcon />
              </ListItemIcon>
              <ListItemText primary="My Recipes" />
            </ListItem>
            <ListItem button onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItem>
          </List>
        </div>
      </Drawer>
    </>
  );
};

export default Sidebar;
