import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import {useTodosDispatch } from "../contexts/todosContext";
import { useToast } from "../contexts/ToastContext";

export default function Todo({ todo, showDelete, showUpdate }) {
  const dispatch = useTodosDispatch();
  const { showHideToast } = useToast();
  // Event Handeler
  function handleCheckClick() {
    dispatch({type:"toggledCompleted" , payload:todo})
    if (todo.isCompleted) {
    showHideToast("تم الحذف من المنجز");
  } else {
    showHideToast("تم الإضافة إلي المنجز");
  }
  }
  function handelDeleteClick() {
    showDelete(todo);
  }
  function handelUpdateClick() {
    showUpdate(todo);
  }
  return (
    <>
      <Card
        sx={{
          minWidth: 275,
          backgroundColor: "#283593",
          color: "white",
          marginTop: 5,
          transition: "transform .2s, box-shadow .2s, background-color .2s",
          "&:hover": {
            backgroundColor: "#1e3f8a",
            transform: "scale(1.02)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)"
          }
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 8, md: 8, lg: 8 }}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none"
                }}
              >
                {todo.title}
              </Typography>
              <Typography variant="h6" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={{ xs: 0, sm: 4, md: 4, lg: 4 }}
              display="flex"
              justifyContent="space-around"
              gap={1}
              alignItems="center"
            >
              <IconButton
                aria-label="check"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px"
                }}
                onClick={handleCheckClick}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                aria-label="edit"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px"
                }}
                onClick={handelUpdateClick}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              <IconButton
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px"
                }}
                onClick={handelDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
