import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// dialog import
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

// components
import Todo from "./Todo";

// context
import { useTodos , useTodosDispatch } from "../contexts/todosContext";
import { useToast } from "../contexts/ToastContext";
import { useState,  useEffect, useMemo} from "react";

export default function TodoList() {
  //* this is custome hook return the useContext(TodosContext);
  const todos = useTodos();
  //* this is custome hook return the useContext(DispatchContext);
  const dispatch = useTodosDispatch();
  //* todos in Reducer work like state when change component re-rendering
  const { showHideToast } = useToast();
  

  const [dialogTodo, setDialogTodo] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdate] = useState(false);
  const [titleInput, setTiltlInput] = useState("");
  const [displaydedTodosType, setDisplayedTodosType] = useState("all");

  // * filterion array (Refacoring)
  //~ each time componet is redering this function is called for each re-rederin , so if have 1000 todos this make the app slower , is not good for perfomance , componet is re-redering when open app and for each time state change , so if state for input change componet is re-redering ,but todos not change why call todso function agine  , we slove this problem with useMemo
  //~ so we need make this calc when todos is changing
  const completedTodos = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]); // just do filterion when todos is changing

  const notcompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  let todosToBeRendered = todos;
  if (displaydedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displaydedTodosType === "non-completed") {
    todosToBeRendered = notcompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  // give todos form the local Storge , this code while be called once when the component load
  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  // Handelers
  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }
  function handleAddClick() {
    dispatch({type : "added" , payload: {title:titleInput, }})
    //* this just two function change the UI , that is the Jop of teh component not Reducer
     setTiltlInput("");
    showHideToast("تمت الإضافة بنجاح");
  }

  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }
  function openUpdateDialog(todo) {
    setDialogTodo(todo);
     setShowUpdate(true);
  }

  function handelDeleteClose() {
    setShowDeleteDialog(false);
  }
   function handeUpdatelClose() {
    setShowUpdate(false);
  }
  function handelDeleteConfirm() {
     dispatch({type : "deleted" , payload: {id:dialogTodo.id}})
    setShowDeleteDialog(false);
    showHideToast("تم الحذف بنجاح")
  }
   function handelUpdateConfirm() {
      dispatch({type : "updated" , payload: {id:dialogTodo.id , title:dialogTodo.title , details:dialogTodo.details}})
     handeUpdatelClose();
       showHideToast("تم التعديل بنجاح")
  }

  const todosTask = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />;
  });
  return (
    <>
      {/* delete modal (popup)  */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        onClose={handelDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من رغبتك في حذف المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelDeleteClose}>إغلاق</Button>
          <Button onClick={handelDeleteConfirm} autoFocus>
            نعم، قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
        {/* delete modal (popup)  */}
      {/* Update modal */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handeUpdatelClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">تعديل مهمة</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            type="email"
            fullWidth
            variant="standard"
            value={dialogTodo.title}
            onChange={(e) =>
              setDialogTodo({ ...dialogTodo, title: e.target.value })
            }
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            type="email"
            fullWidth
            variant="standard"
            value={dialogTodo.details}
            onChange={(e) =>
              setDialogTodo({ ...dialogTodo, details: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handeUpdatelClose}>إغلاق</Button>
          <Button onClick={handelUpdateConfirm} autoFocus>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>
      {/* Update modal */} 
      <Container maxWidth="sm">
        <Card
          sx={{
            minWidth: 275,
            "&::-webkit-scrollbar": {
              width: "8px"
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "#f1f1f1",
              borderRadius: "10px"
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#888",
              borderRadius: "10px"
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "#555"
            }
          }}
          style={{ maxHeight: "90vh", borderRadius: "10px", overflowY: "auto" }}
        >
          <CardContent>
            <Typography variant="h1" style={{ fontWeight: "400" }}>
              مهامي
            </Typography>
            <Divider />
            <ToggleButtonGroup
              style={{ direction: "ltr", marginTop: "30px" }}
              value={displaydedTodosType}
              exclusive
              onChange={changeDisplayedType}
              aria-label="text alignment"
              color={"primary"}
            >
              <ToggleButton value="non-completed">غير المنجز</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>
            {todosTask}
            <Grid container spacing={2} style={{ marginTop: "20px" }}>
              <Grid
                size={8}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => {
                    setTiltlInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid
                size={4}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <Button
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  onClick={handleAddClick}
                  disabled={titleInput.length === 0}
                >
                  إضافة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

// ** Refactoring  1 (all state change for each render)** //
// * we need calc connect with partical state just call when this state is change
// * this can solve with useMemo Hook --> do caching(memoizing) , save last value of variables
//* useMemo(function , [dependency])
//* when you use useMemo and the dependency not changing and component is re-redering he jsut take last value of useMemo without make the calction agin , this is Greate for perfromance
// *Prefer useMemo when you just need to compute and use a value. --> return value
//*Use useEffect if you need to update state or perform side effects. --> not return value
// ? clearing after use useEffect


// ** Refactoring  2(Moving The Dialog Modals UP)** //
// ! for each todos we have two dialog , one for edit and other for delete , this increase the number of nodes in tree without reson
// * think for examples if have 1000 todos then have 1000 deletel and 1000 update dialog
// * so we need tow dialog for all todos , one for delete and other for update
// * after this edit we have more perfomance for my app



// ** Refactor 3 (Adding Toast as Providers) //
// ? search Toast in mui , Toast in this project call (snackbar)


// ** Refactor 4 (Turning The Context Into Provider) ** //
// * one of the best practice is divide the logic of programing into units , this units have the logic just needed , and this units is indepent
// * so most best practice in programmin commanldy have this way , for examples single-responsibility , separation of concerns and other
// * (Turning The Context Into Provider) ==> this operation called provider desgin pattern




// ** Refactor 5 Applying useReducer **//



//** Refactor 6 Combining Reducer With Context *//


