import React from "react";
import "./Omelette.css"

import { Container, Typography, Paper, Box, Table, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";

const OmeletteRecipe = () => {
  return (
    <Container sx={{ mt: 4, maxWidth: "800px" }}>
     
      <Box display="flex" justifyContent="center" my={3}>
        <img src="omlettee.jpeg" alt="Omelette" width="50%" style={{ borderRadius: 10, boxShadow: "2px 2px 10px rgba(0, 0, 0, 0.2)" }} />
      </Box>

      <Typography variant="h4" align="center" gutterBottom>
        Simple Omelette Recipe
      </Typography>
      <Typography variant="body1" align="center" paragraph>
        An easy and quick dish, perfect for any meal. This classic omelette combines beaten eggs cooked to perfection, optionally filled with your choice of cheese, vegetables, or meats.
      </Typography>
      <hr />

      <Typography variant="h5">Preparation Time</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <ul>
          <li><strong>Total:</strong> Approximately 10 minutes</li>
          <li><strong>Preparation:</strong> 5 minutes</li>
          <li><strong>Cooking:</strong> 5 minutes</li>
        </ul>
      </Paper>
      <hr />

      <Typography variant="h5">Ingredients</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <ul>
          <li>2-3 large eggs</li>
          <li>Salt, to taste</li>
          <li>Pepper, to taste</li>
          <li>1 tablespoon of butter or oil</li>
          <li>Optional fillings: cheese, diced vegetables, cooked meats, herbs</li>
        </ul>
      </Paper>
      <hr />

      <Typography variant="h5">Instructions</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <ol>
          <li><strong>Beat the eggs:</strong> In a bowl, beat the eggs with salt and pepper. Add water or milk for a fluffier texture.</li>
          <li><strong>Heat the pan:</strong> Use a non-stick frying pan on medium heat and add butter or oil.</li>
          <li><strong>Cook the omelette:</strong> Pour in the eggs and tilt the pan to spread them evenly.</li>
          <li><strong>Add fillings (optional):</strong> When eggs begin to set, add your chosen fillings.</li>
          <li><strong>Fold and serve:</strong> Once the edges cook, fold the omelette in half and let it sit for another minute.</li>
          <li><strong>Enjoy:</strong> Serve hot with additional salt and pepper if needed.</li>
        </ol>
      </Paper>
      <hr />

  
      <Typography variant="h5">Nutrition</Typography>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell><strong>Calories</strong></TableCell>
              <TableCell align="center">277 kcal</TableCell>
            </TableRow>
            <TableRow>
              <TableCell><strong>Carbs</strong></TableCell>
              <TableCell align="center">0g</TableCell>
            </TableRow>
            <TableRow>
              <TableCell><strong>Protein</strong></TableCell>
              <TableCell align="center">20g</TableCell>
            </TableRow>
            <TableRow>
              <TableCell><strong>Fat</strong></TableCell>
              <TableCell align="center">22g</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default OmeletteRecipe;