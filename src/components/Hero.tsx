import { Box, Typography, Button } from "@mui/material";
import { motion } from 'framer-motion'

const stats = [
  { label: '10+ Years', desc: 'Experience' },
  { label: '5000+', desc: 'Successful Clients' },
  { label: 'Global', desc: 'Programs' },
]

const Hero = () => {
  return (
    <Box
      sx={{
        minHeight: '88vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        color: '#fff',
        overflow: 'hidden',
        backgroundImage: `linear-gradient(rgba(7,28,53,0.55), rgba(7,28,53,0.55)), url(https://images.unsplash.com/photo-1502920917128-1aa500764b5b?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&s=2b4d6f7c8b4c6d1d)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
      }}
    >
      <Box sx={{ maxWidth: 1100, width: '100%', textAlign: 'center' }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '2rem', md: '3.5rem' },
              lineHeight: 1.02,
              color: 'transparent',
              backgroundClip: 'text',
              backgroundImage: 'linear-gradient(90deg, #F5D18E, #FAD961)',
            }}
          >
            Premium Immigration & Global Mobility Advisory
          </Typography>

          <Typography variant="h6" sx={{ color: 'text.secondary', mb: 4 }}>
            Bespoke residency and citizenship solutions for high-net-worth individuals and families.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 6 }}>
            <motion.div whileHover={{ scale: 1.03 }}>
              <Button variant="contained" color="primary" size="large">
                Book Free Consultation
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }}>
              <Button variant="outlined" size="large" sx={{ borderColor: 'rgba(255,255,255,0.12)', color: '#fff' }}>
                Explore Programs
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Box>

      {/* floating stats */}
      <Box sx={{ position: 'absolute', right: 24, top: '30%', display: { xs: 'none', md: 'flex' }, gap: 2, flexDirection: 'column' }}>
        {stats.map((s) => (
          <Box
            key={s.label}
            component={motion.div}
            whileHover={{ y: -6 }}
            sx={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.06)',
              px: 3,
              py: 2,
              borderRadius: 2,
              backdropFilter: 'blur(6px)',
              textAlign: 'center',
              minWidth: 160,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>{s.label}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.desc}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default Hero;