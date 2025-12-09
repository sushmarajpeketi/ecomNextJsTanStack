import { useContext } from "react";
import styles from "./page.module.css";
import { Box } from "@mui/material";
import { userContext } from "./_context/UserProvider";

export default function Home() {
    // const cxt =  useContext(userContext)
    // let user = cxt?.user
    // let loading = cxt?.loading
    // if(loading){
    //   return <Box> Loading....</Box>
    // }
    // if(!user){
    //   return null
    // }
  return (
    <Box sx={{width:"100%",height:"100%"}}></Box>
  );
}
