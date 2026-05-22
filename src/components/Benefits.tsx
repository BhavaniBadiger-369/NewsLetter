import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
} from "@mui/material";
import { FlightTakeoff, BusinessCenter, School, FamilyRestroom } from '@mui/icons-material'
import { motion } from 'framer-motion'

const items = [
  { title: 'Visa-Free Travel', icon: <FlightTakeoff fontSize="large" /> },
  { title: 'Global Business Opportunities', icon: <BusinessCenter fontSize="large" /> },
  { title: 'World-Class Education', icon: <School fontSize="large" /> },
  { title: 'Family Security', icon: <FamilyRestroom fontSize="large" /> },
]

const Benefits = () => {
  const theme = useTheme()

  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Box sx={{ px: { xs: 3, md: 6 }, maxWidth: 1400, mx: 'auto' }}>
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 6 }}>
          Why Choose Global Citizenship?
        </Typography>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,1fr)', md: 'repeat(4,1fr)' } }}>
        {items.map((it, i) => (
          <motion.div whileHover={{ y: -8 }} key={i}>
            <Card sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              px: 3,
              py: 6,
              textAlign: 'center',
              border: `1px solid rgba(255,255,255,0.04)`,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
              boxShadow: '0 8px 24px rgba(2,6,23,0.45)',
              transformOrigin: 'center',
              height: '100%'
            }}>
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2, color: theme.palette.primary.main }}>
                  {it.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {it.title}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Benefits;