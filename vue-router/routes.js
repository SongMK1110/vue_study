import Vue from "vue";
import VueRouter from "vue-router";
import NumberBaseball from "../숫자야구/NumberBaseball.vue";
import ResponseCheck from "../반응속도체크/ResponseCheck.vue";
import rps from "../가위바위보/rps.vue";
import LottoGenerate from "../로또/LottoGenerator.vue";
import GameMatcher from "./GameMatcher";

Vue.use(VueRouter);

export default new VueRouter({
  mode: "history",
  routes: [
    { path: "/number-baseball", component: NumberBaseball },
    { path: "/response-check", component: ResponseCheck },
    { path: "/rock-scissors-paper", component: rps },
    { path: "/lotto-generator", component: LottoGenerate },
    { path: "/game/:name", component: GameMatcher },
  ],
});
