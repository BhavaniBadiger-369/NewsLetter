import { Box, Typography, useTheme } from '@mui/material'
import { CheckCircle, Description, HowToReg, VerifiedUser, Flag } from '@mui/icons-material'
import { motion } from 'framer-motion'

const steps = [
  { title: 'Consultation', icon: <Description /> },
  { title: 'Documentation', icon: <HowToReg /> },
  { title: 'Application', icon: <CheckCircle /> },
  { title: 'Approval', icon: <VerifiedUser /> },
  { title: 'Citizenship', icon: <Flag /> },
]

const Process = () => {
  const theme = useTheme()
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        width: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        background: 'linear-gradient(135deg, rgba(7,28,53,0.95) 0%, rgba(11,37,70,0.9) 100%), url(https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Box sx={{ px: { xs: 3, md: 6 }, maxWidth: 1400, mx: 'auto' }}>
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 8 }}>
          Our Proven Process
        </Typography>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,1fr)', md: 'repeat(5,1fr)' } }}>
          {steps.map((s, i) => (
            <motion.div whileHover={{ y: -8 }} key={s.title}>
              <Box sx={{ p: 4, background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 2, boxShadow: '0 8px 32px rgba(2,6,23,0.5)', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Box sx={{ fontSize: 48, mb: 1, color: theme.palette.primary.main }}>{s.icon}</Box>
                <Typography sx={{ fontWeight: 800, mb: 1 }}>{s.title}</Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: 13 }}>
                  {`Step ${i + 1}: ${s.title.toLowerCase()}`}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Process