import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
} from "@mui/material";
import { motion } from 'framer-motion'

interface Program {
  title: string;
  description: string;
  img: string;
  tags: string[];
}

const programs: Program[] = [
  {
    title: 'Portugal Golden Visa',
    description: 'Residency-by-investment program leading to European citizenship.',
    img: 'https://images.unsplash.com/photo-1569959220744-ff553533f492?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9ydHVnYWx8ZW58MHx8MHx8fDA%3D',
    tags: ['EU', 'Investment', 'Residency'],
  },
  {
    title: 'Canada Immigration',
    description: 'A pathway to permanent residency and citizenship opportunities.',
    img: 'https://images.unsplash.com/photo-1588733103629-b77afe0425ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2FuYWRhfGVufDB8fDB8fHww',
    tags: ['PR', 'Points Based', 'Family'],
  },
  {
    title: 'Caribbean Citizenship',
    description: 'Fast-track citizenship programs with global mobility benefits.',
    img: 'https://images.unsplash.com/photo-1654270138411-fc09e34697ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2FyaWJiZWFuJTIwY2Fybml2YWx8ZW58MHx8MHx8fDA%3D',
    tags: ['Fast-Track', 'Investment', 'Passport'],
  },
]

const Programs = () => {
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
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 6 }}>
          Citizenship Programs
        </Typography>

        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' } }}>
        {programs.map((p, i) => (
          <motion.div whileHover={{ scale: 1.03 }} key={i}>
            <Card sx={{ overflow: 'hidden', boxShadow: '0 10px 30px rgba(2,6,23,0.45)', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Box component="img" src={p.img} alt={p.title} sx={{ height: 180, width: '100%', objectFit: 'cover' }} />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{p.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2 }}>{p.description}</Typography>

                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    {p.tags.map((t) => (
                      <Chip key={t} label={t} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.03)', color: '#fff' }} />
                    ))}
                  </Stack>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <Typography component={motion.span} whileHover={{ x: 6 }} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer' }}>
                    Learn More →
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Programs;