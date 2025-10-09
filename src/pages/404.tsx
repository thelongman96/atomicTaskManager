import CustomButton from "@/components/common/CustomButton";
import { Typography, Paper, Grid, Container } from "@mui/material";
import useNotFound from "./hooks/useNotFound";

const NotFoundPage = () => {
  const { goBack } = useNotFound();
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid item xs={12} lg={8}>
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Container
            maxWidth="lg"
            sx={{
              py: 4,
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              We could not find the page you are looking for.
            </Typography>
            <CustomButton
              onClickFunc={goBack}
              buttonText="Return Home"
              variant="contained"
              testId="return-home"
            />
          </Container>
        </Paper>
      </Grid>
    </Container>
  );
};

export default NotFoundPage;
