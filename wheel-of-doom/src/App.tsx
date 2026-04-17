import { Box, Container, Stack, Typography, Button, Paper } from "@mui/material";

function App() {
  return (
      <Box
          sx={{
            minHeight: "100vh",
            backgroundColor: "#0F172A",
            color: "#F8FAFC",
            py: 6,
          }}
      >
        <Container maxWidth="lg">
          <Stack spacing={4} sx={{ alignItems: 'center' }}>

            {/* Header */}
            <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center' }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                Wheel of Doom 🎯
              </Typography>

              <Typography variant="body1" color="#CBD5E1">
                Spin the wheel to choose the next FE CoP presenter.
              </Typography>

              <Button
                  variant="contained"
                  sx={{
                    mt: 2,
                    backgroundColor: "#22C55E",
                    "&:hover": {
                      backgroundColor: "#16A34A",
                    },
                  }}
              >
                Spin
              </Button>
            </Stack>

            {/* Wheel Placeholder */}
            <Paper
                elevation={3}
                sx={{
                  width: "100%",
                  height: 320,
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#1E293B",
                }}
            >
              <Typography color="#CBD5E1">
                Wheel coming soon...
              </Typography>
            </Paper>

            {/* Bottom Panels */}
            <Box
                sx={{
                  width: "100%",
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "repeat(3, 1fr)",
                  },
                }}
            >
              <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: "#1E293B" }}>
                <Typography sx={{ fontWeight: 'bold' }}>Result</Typography>
                <Typography variant="body2" color="#CBD5E1">
                  No one selected yet.
                </Typography>
              </Paper>

              <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: "#1E293B" }}>
                <Typography sx={{ fontWeight: 'bold' }}>Rules</Typography>
                <Typography variant="body2" color="#CBD5E1">
                  The selected presenter has two weeks to prepare.
                </Typography>
              </Paper>

              <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: "#1E293B" }}>
                <Typography sx={{ fontWeight: 'bold' }}>Recent Presenters</Typography>
                <Typography variant="body2" color="#CBD5E1">
                  Coming soon...
                </Typography>
              </Paper>
            </Box>

          </Stack>
        </Container>
      </Box>
  );
}

export default App;
