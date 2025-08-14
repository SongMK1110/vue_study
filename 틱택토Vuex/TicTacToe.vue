<template>
  <div>
    <div>{{ turn }}님의 턴입니다.</div>
    <!-- <table-component :table-data="tableData" /> -->
    <table-component>
      <tr v-for="(rowData, rowIndex) in tableData" :key="rowIndex">
        <td v-for="(cellData, cellIndex) in rowData" :key="cellIndex">
          {{ cellData }}
        </td>
      </tr>
    </table-component>
    <div v-if="winner">{{ winner }}님의 승리!</div>
  </div>
</template>

<script>
import TableComponent from "./TableComponent.vue";
import store from "./store";
import { mapState } from "vuex";
export default {
  store,
  components: {
    TableComponent,
  },
  computed: {
    ...mapState(["winner", "turn"]),
    // winner() {
    //   return this.$store.state.winner;
    // },
    // turn() {
    //   return this.$store.state.turn;
    // },
  },
  methods: {
    onChangeData() {
      // this.tableData[1][0] = 'X'; 작동하지 않음
      // Vue.set(this.tableData[1], 0, "X");
      // this.$set(this.tableData[1], 0, "X"); // Vue.set과 동일
    },
  },
};
</script>

<style>
table {
  border-collapse: collapse;
}
td {
  border: 1px solid black;
  width: 40px;
  height: 40px;
  text-align: center;
}
</style>
