import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Grid,
  useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

function Signup() {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
          <Typography
            sx={{
              color: '#fff',
              fontFamily: 'monospace',
              fontSize: { xs: '1rem', sm: '1.25rem' },
              letterSpacing: '1px',
              textAlign: 'center',
            }}
          >
            Create New Account
          </Typography>
        </Box>

        {/* Form Body */}
        <Box
          component="form"
          sx={{
            p: { xs: 3, sm: 6 },
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
          }}
        >
          <Grid container spacing={4} justifyContent="center">
            {/* Left Column */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                width: '100%',
                maxWidth: { xs: '100%', sm: '20rem' },
              }}
            >
              <TextField
                label="NAME"
                name="name"
                variant="standard"
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
                }}
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '1rem',
                  },
                }}
                value={form.name}
                onChange={handleChange}
              />
              <TextField
                label="EMAIL"
                name="email"
                variant="standard"
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
                }}
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '1rem',
                  },
                }}
                value={form.email}
                onChange={handleChange}
              />
              <TextField
                label="NEW PASSWORD"
                name="password"
                variant="standard"
                type={showPassword ? 'text' : 'password'}
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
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
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '0.95rem',
                  },
                }}
                value={form.password}
                onChange={handleChange}
              />
            </Grid>

            {/* Right Column */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                width: '100%',
                maxWidth: { xs: '100%', sm: '20rem' },
              }}
            >
              <TextField
                label="USERNAME"
                name="username"
                variant="standard"
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
                }}
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '1rem',
                  },
                }}
                value={form.username}
                onChange={handleChange}
              />
              <TextField
                label="PHONE NO."
                name="phone"
                variant="standard"
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
                }}
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '1rem',
                  },
                }}
                value={form.phone}
                onChange={handleChange}
              />
              <TextField
                label="CONFIRM NEW PASSWORD"
                name="confirmPassword"
                variant="standard"
                type={showConfirm ? 'text' : 'password'}
                fullWidth
                InputProps={{
                  style: {
                    fontSize: '1rem',
                    fontWeight: 400,
                  },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirm((prev) => !prev)}
                        edge="end"
                        sx={{ color: '#a2a2a2' }}
                        tabIndex={-1}
                      >
                        {showConfirm ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                InputLabelProps={{
                  style: {
                    color: '#a2a2a2',
                    fontSize: '0.95rem',
                  },
                }}
                value={form.confirmPassword}
                onChange={handleChange}
              />

              {/* Signup Button */}
              <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' }, mt: 4 }}>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: '#04706B',
                    color: '#fff',
                    fontWeight: 400,
                    fontSize: '1.1rem',
                    textTransform: 'none',
                    borderRadius: '12px',
                    width: { xs: '100%', sm: 230 },
                    py: 1.2,
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#035c54', boxShadow: 'none' },
                  }}
                >
                  SIGN UP
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default Signup;
