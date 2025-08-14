<template>
  <div id="app" class="container">
    <h1 class="text-center">Todo App</h1>
    <CompletedTodo />
    <AddTodo @add-todo="addTodo" />
    <hr />
    <TodoList @toggle-checkbox="toggleCheckbox" @click-delete="deleteTodo" />
    <UserList />
    <HelloMessage
      :message="'안녕하세요!'"
      :count="5"
      @hello-event="handleHello"
    />
  </div>
</template>

<script>
import AddTodo from "./components/AddTodo.vue";
import CompletedTodo from "./components/CompletedTodo.vue";
import HelloMessage from "./components/HelloMessage.vue";
import TodoList from "./components/TodoList.vue";
import UserList from "./components/UserList.vue";
import Pokedex from "pokedex-promise-v2";

const P = new Pokedex();

// (async () => {
//   // with Async/Await
//   try {
//     const golduckSpecies = await P.getPokemonSpeciesByName("golduck");
//     const frenchName = golduckSpecies.names.filter(
//       (pokeAPIName) => pokeAPIName.language.name === "fr"
//     )[0].name;
//     console.log(frenchName);
//   } catch (error) {
//     throw error;
//   }
// })();

// 포켓몬 1마리 상세정보
P.getPokemonByName("pikachu") // or id
  .then((res) => {
    console.log(res.name); // pikachu
    console.log(res.types); // 전기 타입 정보
    console.log(res);
  })
  .catch(console.error);

// 포켓몬 목록
P.getPokemonsList({ limit: 10, offset: 0 })
  .then((res) => console.log(res.results))
  .catch(console.error);

export default {
  components: {
    TodoList,
    AddTodo,
    CompletedTodo,
    UserList,
    HelloMessage,
  },
  data() {
    return {
      // todos: [
      //   { id: 1, text: "buy a car", checked: false },
      //   { id: 2, text: "play game", checked: false },
      // ],
      // todoText: "",
    };
  },
  methods: {
    handleHello(payload) {
      console.log("받은 메세지: ", payload);
    },
    // addTodo(value) {
    //   this.todos.push({
    //     id: Math.random(),
    //     text: value,
    //     checked: false,
    //   });
    //   this.todoText = "";
    // },
    // toggleCheckbox({ id, checked }) {
    //   const index = this.todos.findIndex((todo) => {
    //     return todo.id === id;
    //   });
    //   this.todos[index].checked = checked;
    // },
    // deleteTodo(id) {
    //   // const index = this.todos.findIndex((todo) => {
    //   //   return todo.id === id;
    //   // });
    //   // this.todos.splice(index, 1);
    //   this.todos = this.todos.filter((todo) => todo.id !== id);
    // },
  },
};
</script>

<style></style>
