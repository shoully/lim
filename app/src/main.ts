import { startGameApp } from "./gameApp";

const mount = document.getElementById("app");
if (!mount) throw new Error("Missing #app");

startGameApp(mount);