import { Box, Typography, Card, CardContent, Avatar, useTheme } from "@mui/material";
import { Star } from '@mui/icons-material'
import { motion } from 'framer-motion'

interface Testimonial {
  name: string;
  review: string;
  rating?: number;
}

const testimonials: Testimonial[] = [
  { name: 'Daniel Thomas', review: 'XIPHIAS Immigration made our citizenship journey seamless and stress-free.', rating: 5 },
  { name: 'Sophia Williams', review: 'Professional guidance and excellent support throughout the entire process.', rating: 5 },
]

const Testimonials = () => {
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
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 6 }}>
          What Our Clients Say
        </Typography>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2,1fr)' } }}>
        {testimonials.map((t, i) => (
          <motion.div whileHover={{ y: -8 }} key={i}>
            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))', border: '1px solid rgba(255,255,255,0.04)', boxShadow: '0 10px 30px rgba(2,6,23,0.4)' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1 }}>
                  <Avatar sx={{ bgcolor: theme.palette.primary.main }}>{t.name.charAt(0)}</Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 800 }}>{t.name}</Typography>
                    <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                      {Array.from({ length: t.rating ?? 5 }).map((_, idx) => (
                        <Star key={idx} sx={{ color: '#F5D18E', fontSize: 18 }} />
                      ))}
                    </Box>
                  </Box>
                </Box>

                <Typography sx={{ color: 'text.secondary' }}>
                  "{t.review}"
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

export default Testimonials;