import { Box, Typography, Stack, Button } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        background: "#071C35",
        color: "#fff",
        py: 8,
        px: 4,
        textAlign: "center",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 2,
        }}
      >
        Begin Your Global Journey Today
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: "700px",
          mx: "auto",
          mb: 4,
          color: "#D0D5DD",
        }}
      >
        Discover premium residency and citizenship programs
        designed to secure your future and expand your global
        opportunities.
      </Typography>

      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        spacing={2}
        sx={{ justifyContent: "center", mb: 5 }}
      >
        <Button
          variant="contained"
          sx={{
            background: "#D4AF37",
            color: "#000",
            fontWeight: "bold",
            borderRadius: "30px",
            px: 4,
          }}
        >
          Book Consultation
        </Button>

        <Button
          variant="outlined"
          sx={{
            borderColor: "#fff",
            color: "#fff",
            borderRadius: "30px",
            px: 4,
          }}
        >
          Explore Programs
        </Button>
      </Stack>

      <Typography variant="body2" color="#98A2B3">
        © 2026 XIPHIAS Immigration Pvt. Ltd. All Rights Reserved.
      </Typography>

      <Typography variant="body2" sx={{ color: "#98A2B3", mt: 1 }}>
        www.xiphiasimmigration.com
      </Typography>
    </Box>
  );
};

export default Footer;