import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link } from '@mui/material';

import {
  Box,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

function Login() {
  const [form, setForm] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Box
      sx={{
        backgroundColor: '#C5DEDE',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 2,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1200,
          bgcolor: '#fff',
          borderRadius: 0,
          overflow: 'hidden',
        }}
      >
        {/* Header Bar */}
        <Box
          sx={{
            backgroundColor: '#04706B',
            height: { xs: 70, sm: 90 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: '#fff',
                fontFamily: 'monospace',
                fontSize: { xs: '2rem', sm: '2.2rem' },
                letterSpacing: '2px',
                textAlign: 'center',
                fontWeight: 400,
                mb: 1,
              }}
            >
              Login
            </Typography>
            <Typography
              sx={{
                color: '#fff',
                fontFamily: 'monospace',
                fontSize: { xs: '1rem', sm: '1.1rem' },
                letterSpacing: '1px',
                textAlign: 'center',
                mt: -1,
              }}
            >
              Sign in to continue
            </Typography>
          </Box>
        </Box>

        {/* Login Form Body */}
        <Box
          component="form"
          sx={{
            p: { xs: 3, sm: 6 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            minHeight: 380,
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: { xs: 350, sm: 420 },
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              mx: 'auto',
              mt: 5,
            }}
          >
            <TextField
              label="USERNAME"
              name="username"
              variant="standard"
              fullWidth
              InputProps={{
                style: { fontSize: '1rem', fontWeight: 400 },
              }}
              InputLabelProps={{
                style: { color: '#a2a2a2', fontSize: '1rem' },
              }}
              value={form.username}
              onChange={handleChange}
            />
            <TextField
              label="NEW PASSWORD"
              name="password"
              type={showPassword ? 'text' : 'password'}
              variant="standard"
              fullWidth
              InputProps={{
                style: { fontSize: '1rem', fontWeight: 400 },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      sx={{ color: '#a2a2a2' }}
                      tabIndex={-1}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              slotProps={{
                inputLabel: {
                  sx: {
                    color: '#a2a2a2',
                    fontSize: '1rem',
                  },
                },
              }}

              value={form.password}
              onChange={handleChange}
            />

          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                bgcolor: '#04706B',
                color: '#fff',
                fontWeight: 400,
                fontSize: '1.1rem',
                textTransform: 'none',
                borderRadius: '8px',
                width: 150,
                py: 1,
                boxShadow: 'none',
                my: 3,
                '&:hover': { bgcolor: '#035c54', boxShadow: 'none' },
              }}
            >
              LOGIN
            </Button>
            <Typography
              sx={{
                color: "#000",
                fontSize: "1rem",
                textAlign: "center",
              }}
            >
              Don’t have Account?{' '}
              {/* <span style={{ color: "#04706B", textDecoration: "underline", cursor: "pointer" }}>
                SignUp
              </span> */}

                <Link
    component={RouterLink}
    to="/signup"
    underline="hover"
    sx={{ color: "#04706B", cursor: "pointer" }}
  >
    SignUp
  </Link>
            </Typography>
          </Box>

        </Box>
      </Box>
    </Box>
  );
}

export default Login;
