import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import Link from '@mui/material/Link';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

interface NavbarProps {
  active: string;
}

const navLinks = ['Главная', 'Список фильмов', 'О фильме'];

function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <Box sx={{ bgcolor: '#66b3ff', py: 1.5, px: { xs: 2, md: 5 } }}>
        <Typography sx={{ color: '#ffffff', fontSize: '18px', fontWeight: 'bold' }}>
          Кинематограф 21 века
        </Typography>
      </Box>


      <AppBar position="static" sx={{ boxShadow: 'none', bgcolor: '#ffffff', position: 'static' }}>
        <Toolbar sx={{ justifyContent: 'flex-end', px: { xs: 2, md: 5 }, py: 1.5, minHeight: 'auto' }}>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navLinks.map((link, i) => (
              <Link
                key={link}
                href="#"
                underline="none"
                sx={{
                  px: 2,
                  py: 0.8,
                  fontSize: '16px',
                  bgcolor: active === String(i + 1) ? '#337ab7' : 'transparent',
                  color: active === String(i + 1) ? '#ffffff' : '#000000',
                  borderRadius: '0 15px 0 15px',
                  '&:hover': {
                    bgcolor: '#337ab7',
                    color: '#ffffff',
                  },
                }}
              >
                {link}
              </Link>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)} sx={{ color: '#000000' }}>
              <MenuIcon />
            </IconButton>

            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                <MenuList sx={{ textAlign: 'center' }}>
                  {navLinks.map((link, i) => (
                    <MenuItem
                      key={link}
                      onClick={toggleDrawer(false)}
                      sx={
                        active === String(i + 1)
                          ? { bgcolor: '#337ab7', color: '#ffffff', borderRadius: '0 15px 0 15px', justifyContent: 'center' }
                          : { justifyContent: 'center', '&:hover': { bgcolor: '#337ab7', color: '#ffffff' } }
                      }
                    >
                      {link}
                    </MenuItem>
                  ))}
                </MenuList>
              </Box>
            </Drawer>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}

export default Navbar;