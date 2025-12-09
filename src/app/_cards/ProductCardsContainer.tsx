"use client";
import React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { UserType } from "../_types/user";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { IconButton } from "@mui/material";
import { useRouter } from "next/navigation";
import { useBreakPoints } from "../_responsive/useBreakPoints";
import { ProductType } from "../_types/productType";

import CardMedia from "@mui/material/CardMedia";

const ProductCardsContainer = ({
  products,
  user,
}: {
  products: ProductType[];
  user: UserType | null;
}) => {
  const router = useRouter();
  const { isMobile, isTablet, isDesktop } = useBreakPoints();
  const [confirmDelete, setConfirmDelete] = React.useState({
    open: false,
    id: "",
    loading: false,
  });
  const askDelete = (id: string) =>
    setConfirmDelete({ open: true, id, loading: false });
  return (
    <Box sx={{ flexGrow: 1 ,padding:2}}>
      <Grid
        container
        spacing={{ xs: 1, sm: 2, md: 2 }}
        columns={{ xs: 1, sm: 6, md: 6 }}
        sx={{ display: "flex" ,justifyContent:"center"}}
      >
        {products.map((product, index) => (
          <Grid
            key={index}
            size={{ xs: 12, sm: 3, md: 3 }}
            sx={{ display: "flex",justifyContent:"center" }}
          >
            <Box sx={{display:"flex", flex: 1 ,justifyContent:{xs:"center",sm:"center"}}}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  // maxWidth:"300px",
                  maxHeight:"300px",
                  width:{xs:"90%"},
                  position:"relative"
                }}
              >
                <CardMedia
                  sx={{ height: 160,borderBottom:"0.6px solid gray" }}
                  image={product.image}
                  title="green iguana"
                />
                <CardContent sx={{maxHeight:'100px'}}>
                  <Typography gutterBottom variant="body1" sx={{ color: "text.secondary" ,fontWeight:900 }} component="div">
                    {product.name.toLocaleUpperCase()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary"  }}>
                   {product.description}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                   <label>Price:</label> {product.price}
                  </Typography>
                </CardContent>

                <CardActions sx={{position:"relative",right:0}}>
                  {user?.permissions["products"].includes("write") ? (
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() =>
                        router.push(`/products/edit/${product.id}`)
                      }
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                  ) : null}

                  {user?.role === "superadmin" &&
                  user?.permissions["products"].includes("delete") ? (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => askDelete(product.id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                </CardActions>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductCardsContainer;
