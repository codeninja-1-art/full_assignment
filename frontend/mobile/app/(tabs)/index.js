
import { StyleSheet,Text,View,StatusBar,TextInput , TouchableOpacity,FlatList,Switch} from "react-native";
import {useState} from "react";


export default function App() {
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [tasks,setTasks] = useState([]);
  const [editIndex,setEditIndex]=useState(-1);
  const [isDark,setIsDark] = useState(false);

  const handleAddTask = () => {
  if(title){
    if(editIndex !== -1){
      //Edit Existing Task
      const updatedTasks=[...tasks];
      updatedTasks[editIndex]={title,description};
      setTasks(updatedTasks);
      setEditIndex(-1);
    }else{
      setTasks([...tasks,{title,description}]);
    }
    setTitle("");
    setDescription("");
  }
};

  const renderItem=({item,index})=>{
    return (
    <View style={themestyles.task}>
      <View style={themestyles.taskTextContainer}>

        <Text style={themestyles.taskText}>{item.title}</Text>
        <Text style={themestyles.taskText}>{item.description}</Text>
     
    </View>
      <View style={themestyles.taskActions}>

          <TouchableOpacity style={themestyles.editButton}onPress={()=>handleEditTask(index)}>
            <Text style={themestyles.buttonText}> Edit </Text>
          </TouchableOpacity>

           <TouchableOpacity style={themestyles.deleteButton}onPress={()=>handleDeleteTask(index)}>
            <Text style={themestyles.buttonText} > Delete </Text>
          </TouchableOpacity>

      </View>
      </View>
    );
  };

  const handleEditTask = (index)=>{
    const taskToEdit=tasks[index];
    setTitle(taskToEdit.title);
    setDescription(taskToEdit.description);
    setEditIndex(index);
  }

  const handleDeleteTask=(index)=>{
    const updatedTasks=[...tasks];
    updatedTasks.splice(index,1);
    setTasks(updatedTasks);
  }

  const themestyles=isDark ? darkStyles:lightStyles;


  return (
    <View style={themestyles.container}>
      <StatusBar 
        barStyle="dark-content"
        backgroundColor="skyblue" 
      />
      <Text style={themestyles.title}> TO DO App </Text>

      <Switch value={isDark} onValueChange={setIsDark}/>

      <TextInput 
        style={themestyles.input}
        placeholder="Enter Title"
        placeholderTextColor={isDark ? "#aaa":"#555"}
        value={title}
        onChangeText={setTitle}
      />

       <TextInput 
        style={themestyles.input} 
        placeholder="Enter Description"
        placeholderTextColor={isDark ? "#aaa":"#555"}
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={themestyles.addButton} onPress={handleAddTask}>
        <Text style={themestyles.addButtonText}>
          {editIndex !== -1 ? "Update Task":"Add Task"}
        </Text>
      </TouchableOpacity>

      <FlatList data={tasks}
       renderItem={renderItem}
       keyExtractor={(item,index)=>index.toString()}
       />
       
    </View>
  );
}

const lightStyles=StyleSheet.create({

  container: { flex: 1, backgroundColor: "white", alignItems: "center", paddingTop: 50 },
  title: { fontSize: 30, fontWeight: "bold", color: "dodgerblue", marginRight: 10 },
  input: { borderWidth: 2, borderRadius: 7, borderColor: "blue", padding: 10, width: "75%", height: 50, marginBottom: 10, fontSize: 18, color: "black" },
  taskTextContainer: {flexDirection: "column",marginRight: 10,},
  addButton: { backgroundColor: "dodgerblue", paddingVertical: 15, width: "75%", borderRadius: 5, alignItems: "center", marginBottom: 12 },
  addButtonText: { color: "white", fontWeight: "bold", fontSize: 18 },
  task: { flexDirection: "row", justifyContent: "space-between", padding: 10, borderRadius: 5, marginBottom: 5, width: "100%", alignItems: "center" },
  taskText: { fontSize: 16, color: "black" },
  taskActions: { flexDirection: "row" },
  editButton: { backgroundColor: "orange", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5, marginRight: 10 },
  deleteButton: { backgroundColor: "red", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 },
  buttonText: { color: "white", fontWeight: "bold" },
 
});

const darkStyles=StyleSheet.create({

  container: { flex: 1, backgroundColor: "#121212", alignItems: "center", paddingTop: 50 },
  title: { fontSize: 30, fontWeight: "bold", color: "white", marginRight: 10 },
  input: { borderWidth: 2, borderRadius: 7, borderColor: "white", padding: 10, width: "75%", height: 50, marginBottom: 10, fontSize: 18, color: "white" },
  taskTextContainer: {flexDirection: "coloumn",marginRight: 10,},
  addButton: { backgroundColor: "#1e90ff", paddingVertical: 15, width: "75%", borderRadius: 5, alignItems: "center", marginBottom: 12 },
  addButtonText: { color: "white", fontWeight: "bold", fontSize: 18 },
  task: { flexDirection: "row", justifyContent: "space-between", padding: 10, borderRadius: 5, marginBottom: 5, width: "100%", alignItems: "center" },
  taskText: { fontSize: 16, color: "white" },
  taskActions: { flexDirection: "row" },
  editButton: { backgroundColor: "orange", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5, marginRight: 10 },
  deleteButton: { backgroundColor: "red", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 },
  buttonText: { color: "white", fontWeight: "bold" },


});


