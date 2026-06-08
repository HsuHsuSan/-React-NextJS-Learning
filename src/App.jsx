import CounterApp from "./component_life_cycle";
import Prdouct_list from "./conditionalhandling";
import Form from "./formhandling";
import LoginForm from "./Login_form";
import Student_form from "./Student_form";
function App(){
  return (
    <div>
      <Prdouct_list/>
      <CounterApp/>
      <Form/>
      <Student_form/>
      <LoginForm/>
    </div>
  );
}
export default App;