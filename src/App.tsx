import Header from "./components/Header";
import Search from "./components/Search";
import Main from "./components/Main";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
      <div className=" bg-Neutral_1 min-h-screen">
        <div className=" w-[95%] m-auto flex flex-col gap-10">
          <Header />
          <Search />
          <Main />
        </div>
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
