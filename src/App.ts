import IpViewer from "./widgets/IpViewer/IpViewer";

const App = () => {
  return `
    <main class="app">
      <h1 class="app__title" id="ip">Мой IP</h1>
      ${IpViewer()}
    </main>
  `;
};

export default App;
