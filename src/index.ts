import "./styles.css";
import App from "./App";

type IpJSON = {
  ip: string;
};

const setupIpViewer = (root: Element) => {
  const button = root.querySelector("[data-ip-show]");
  const result = root.querySelector("[data-ip-result]");

  const spinner = root.querySelector("[data-ip-spinner]");

  if (!button || !result || !spinner) {
    return;
  }

  button.addEventListener("click", async () => {
    spinner.classList.remove("ip-viewer__nospin");
    result.textContent = "";

    try {
      const answer = await fetch("https://api.ipify.org?format=json");
      const json = await answer.json() as IpJSON;

      result.classList.remove("ip-viewer__result_error");
      result.textContent = json.ip;

      spinner.classList.add("ip-viewer__nospin");
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Ошибка: API не доступен";

      spinner.classList.add("ip-viewer__nospin");
    }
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
