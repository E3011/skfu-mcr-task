import "./styles.css";
import App from "./App";

type IpJSON = {
  ip: string;
};

const setupIpViewer = (root: Element) => {
  const button = root.querySelector("[data-ip-show]");
  const result = root.querySelector("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    const answer = await fetch("https://api.ipify.org?format=json");

    if(!answer.ok) {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Ошибка: API ещё не подключён";

      return;
    }

    const json = await answer.json() as IpJSON;

    result.classList.remove("ip-viewer__result_error");
    result.textContent = json.ip;
  });
};

const render = () => {
  const appRoot: Element | null = document.querySelector("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
};

window.onload = render;
