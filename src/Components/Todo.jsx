import React from "react";
import "./Todo.css";

export class Todo extends React.Component {
  constructor() {
    super();
    this.state = {
      todo: "",
      todoList: [],
      isEdit: false,
      editIndex: null,
    };
  }

  handleTodo(e) {
    this.setState({
      todo: e.target.value,
    });
  }

  addTodo() {
    let a = [...this.state.todoList, this.state.todo];
    this.setState({
      todoList: a,
      todo: "",
    });
  }

  deleteTodo(index) {
    let del = this.state.todoList.filter((Element, i) => i !== index);
    this.setState({ todoList: del });
  }

  editTodo(index) {
    let edi = this.state.todoList.find((ele, i) => i == index);
    this.setState({
      isEdit: true,
      todo: edi,
      editIndex: index,
    });
  }

  updateTodo() {
    this.state.todoList.splice(this.state.editIndex, 1, this.state.todo);
    this.setState({
      todo: "",
      isEdit: false,
      todoList: this.state.todoList,
      editIndex: null,
    });
  }

  clearTodo() {
    this.setState({
      todoList: [],
      todo: "",
    });
  }

  render() {
    return (
      <div className="main">
        <center>
        <div>
          <input
            type="text"
            onChange={(e) => this.handleTodo(e)}
            placeholder="Enter your task"
            value={this.state.todo}
          />
          {this.state.isEdit ? (
            <button onClick={() => this.updateTodo()} className="add"> update</button>) : (<button onClick={() => this.addTodo()} className="add">Add</button>)}
        </div>
        <div className="list">
          {this.state.todoList.map((e, index) => (
            <div key={index} >
              <div className="child child2">
                <p>{e}</p>
              </div>
              <div className="child child1">
                <button onClick={() => this.editTodo(index)} className="red">Edit</button>
                <button onClick={() => this.deleteTodo(index)} className="red">Delete</button>
              </div>
            </div>
          ))}
          <br />
          <br />
        </div>
        <div>
            <button onClick={() => this.clearTodo()} className="red">Clear All</button>
        </div>
        </center>
      </div>
    );
  }
} 