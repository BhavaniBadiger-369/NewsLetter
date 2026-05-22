import { AppBar, Toolbar, Typography, Button, useScrollTrigger, Box } from "@mui/material";
import { motion } from 'framer-motion'

const Navbar = () => {
  const trigger = useScrollTrigger({ threshold: 20 })

  return (
    <AppBar
      position={trigger ? 'sticky' : 'static'}
      elevation={trigger ? 6 : 0}
      sx={{
        background: trigger ? 'rgba(7,28,53,0.95)' : 'transparent',
        backdropFilter: trigger ? 'saturate(120%) blur(6px)' : 'none',
        py: 1,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: { xs: 2, md: 8 }, maxWidth: 1400, mx: 'auto', width: '100%' }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          XIPHIAS
          <Box component="span" sx={{ color: 'primary.main', ml: 1, fontWeight: 800 }}>
            Immigration
          </Box>
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Button variant="contained" color="primary" size="small">
              Book Free Consultation
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Button variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.12)', color: '#fff' }} size="small">
              Explore Programs
            </Button>
          </motion.div>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar;